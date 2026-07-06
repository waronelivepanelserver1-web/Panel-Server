import { useState } from 'react';
import { Shield, X, Loader2 } from 'lucide-react';
import { useAdmin } from '../hooks/useAdmin';
import type { AdminAuthErrorType } from '../lib/adminAuth';

interface AdminLoginProps {
  onClose: () => void;
}

const AUTH_ERROR_MESSAGES: Record<AdminAuthErrorType, string> = {
  invalid_password: 'Contrasena incorrecta',
  network: 'Error de conexion',
  server: 'Servidor no disponible',
};

export function AdminLogin({ onClose }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { checkPassword, checking } = useAdmin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = await checkPassword(password);
    if (result?.success === true) {
      onClose();
    } else {
      const errorType = result.errorType ?? 'invalid_password';
      setError(AUTH_ERROR_MESSAGES[errorType]);
    }
  };

  return (
    <div className="fantasy-modal-overlay">
      <div className="fantasy-modal-card">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="fantasy-icon-box p-2">
              <Shield className="h-6 w-6 text-slate-900" />
            </div>
            <h2 className="fantasy-section-title text-amber-300">Modo Administrador</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors group"
          >
            <X className="w-5 h-5 text-slate-400 group-hover:text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Contrasena de administrador
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="fantasy-input-lg"
              placeholder="Ingresa la contrasena..."
              autoFocus
            />
          </div>

          {error && (
            <div className="fantasy-alert-error-inline">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={checking || !password}
            className="fantasy-btn fantasy-btn-gold fantasy-btn-block"
          >
            {checking ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Verificando...
              </>
            ) : (
              'Acceder como Administrador'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
