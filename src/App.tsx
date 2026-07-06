import { useState } from 'react';
import { AdminProvider } from './context/AdminContext';
import { Layout } from './components/Layout';
import { SplashScreen } from './components/SplashScreen';

function App() {
  const [ready, setReady] = useState(false);

  if (!ready) {
    return <SplashScreen onFinish={() => setReady(true)} />;
  }

  return (
    <AdminProvider>
      <Layout />
    </AdminProvider>
  );
}

export default App;
