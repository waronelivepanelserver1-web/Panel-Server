import { useState } from 'react';
import { Key, Loader2, Check, AlertCircle, Download, RotateCcw } from 'lucide-react';
import { panelImages } from '../assets/panels';
import { supabase } from '../lib/supabase';
import { useAdmin } from '../hooks/useAdmin';
import { fetchBackupCsv, restoreRankingsFromBackupCsv } from '../lib/rankingBackup';

export function ConfigPanel() {
  const { isAdmin } = useAdmin();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [exportMessage, setExportMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [restoreMessage, setRestoreMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { data: current, error: fetchError } = await supabase
        .from('admin_config')
        .select('id, password_hash')
        .limit(1)
        .maybeSingle();

      if (fetchError) throw fetchError;

      if (!current || current.password_hash !== currentPassword) {
        setMessage({ type: 'error', text: 'La contrasena actual es incorrecta' });
        setLoading(false);
        return;
      }

      const { error: updateError } = await supabase
        .from('admin_config')
        .update({ password_hash: newPassword, updated_at: new Date().toISOString() })
        .eq('id', current.id);

      if (updateError) throw updateError;

      setMessage({ type: 'success', text: 'Contrasena actualizada correctamente' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      console.error('Error updating password:', err);
      setMessage({ type: 'error', text: 'Error al actualizar la contrasena' });
    } finally {
      setLoading(false);
    }
  };

  const handleExportBackup = async () => {
    if (!isAdmin) return;

    setExportLoading(true);
    setExportMessage(null);

    try {
      const csv = await fetchBackupCsv();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const dateStamp = new Date().toISOString().slice(0, 10);
      const filename = `rankings-backup-${dateStamp}.csv`;
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);

      setExportMessage({ type: 'success', text: 'Backup descargado correctamente' });
    } catch (err) {
      console.error('Error exporting rankings backup:', err);
      setExportMessage({ type: 'error', text: 'Error al exportar el backup' });
    } finally {
      setExportLoading(false);
    }
  };

  const handleRestoreBackup = async () => {
    if (!isAdmin) return;

    setRestoreLoading(true);
    setRestoreMessage(null);

    try {
      const csv = await fetchBackupCsv();
      await restoreRankingsFromBackupCsv(csv);
      setShowRestoreConfirm(false);
      setRestoreMessage({ type: 'success', text: 'Backup restaurado correctamente' });
    } catch (err) {
      console.error('Error restoring rankings backup:', err);
      setRestoreMessage({ type: 'error', text: 'Error al restaurar el backup' });
    } finally {
      setRestoreLoading(false);
    }
  };

  return (
    <div className="fantasy-panel-view min-h-full animate-fadeIn">
      <div className="hud-container">
        <div className="hud-header">
          <div className="fantasy-page-header wc-plate-header flex items-start gap-4">
            <div className="wc-race-header-emblem wc-emblem">
              <img
                src={panelImages.admin}
                alt="Administracion"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <h1 className="fantasy-title text-amber-300">Configuracion</h1>
              <p className="fantasy-subtitle">Panel de administracion del servidor</p>
            </div>
          </div>
        </div>

        <div className="hud-body">
          <div className="hud-panel hud-panel--main">
            <div className="hud-module max-w-md">
              <div className="fantasy-card fantasy-glow-gold">
          <div className="mb-6 flex items-center gap-3">
            <div className="fantasy-icon-box p-2">
              <Key className="h-5 w-5 text-slate-900" />
            </div>
            <h2 className="fantasy-section-title text-lg">Cambiar Contrasena</h2>
          </div>

          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Contrasena actual
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="fantasy-input-lg"
                placeholder="Ingresa la contrasena actual..."
                required
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Nueva contrasena
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="fantasy-input-lg"
                placeholder="Ingresa la nueva contrasena..."
                required
              />
            </div>

            {message && (
              <div className={message.type === 'success' ? 'fantasy-alert-success' : 'fantasy-alert-error-inline'}>
                {message.type === 'success' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span className="text-sm">{message.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !currentPassword || !newPassword}
              className="fantasy-btn fantasy-btn-gold fantasy-btn-block"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Actualizando...
                </>
              ) : (
                'Actualizar Contrasena'
              )}
            </button>
          </form>
              </div>

              {isAdmin && (
                <div className="fantasy-card fantasy-glow-gold mt-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="fantasy-icon-box p-2">
                      <Download className="h-5 w-5 text-slate-900" />
                    </div>
                    <h2 className="fantasy-section-title text-lg">Exportar Backup</h2>
                  </div>

                  <p className="fantasy-subtitle mb-4">
                    Descarga un CSV con todos los rankings y posiciones del servidor.
                  </p>

                  {exportMessage && (
                    <div
                      className={
                        exportMessage.type === 'success'
                          ? 'fantasy-alert-success mb-4'
                          : 'fantasy-alert-error-inline mb-4'
                      }
                    >
                      {exportMessage.type === 'success' ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                      <span className="text-sm">{exportMessage.text}</span>
                    </div>
                  )}

                  {restoreMessage && (
                    <div
                      className={
                        restoreMessage.type === 'success'
                          ? 'fantasy-alert-success mb-4'
                          : 'fantasy-alert-error-inline mb-4'
                      }
                    >
                      {restoreMessage.type === 'success' ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                      <span className="text-sm">{restoreMessage.text}</span>
                    </div>
                  )}

                  {showRestoreConfirm && (
                    <div className="fantasy-alert-error-block mb-4">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <div className="space-y-3">
                        <p className="text-sm">
                          Esto sobrescribira todos los rankings actuales con el ultimo backup disponible.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={handleRestoreBackup}
                            disabled={restoreLoading || exportLoading}
                            className="fantasy-btn fantasy-btn-red disabled:opacity-50"
                          >
                            {restoreLoading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Restaurando...
                              </>
                            ) : (
                              'Confirmar restauracion'
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowRestoreConfirm(false)}
                            disabled={restoreLoading}
                            className="fantasy-btn fantasy-btn-blue disabled:opacity-50"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleExportBackup}
                      disabled={exportLoading || restoreLoading}
                      className="fantasy-btn fantasy-btn-gold fantasy-btn-block sm:flex-1"
                    >
                      {exportLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Exportando...
                        </>
                      ) : (
                        <>
                          <Download className="w-5 h-5" />
                          Exportar backup
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setRestoreMessage(null);
                        setShowRestoreConfirm(true);
                      }}
                      disabled={exportLoading || restoreLoading || showRestoreConfirm}
                      className="fantasy-btn fantasy-btn-blue fantasy-btn-block sm:flex-1"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Restaurar ultimo backup
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
