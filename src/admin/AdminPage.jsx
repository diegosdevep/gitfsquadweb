import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import Login from '../components/admin/Login';
import Panel from '../components/admin/Panel';
import './admin.css';

export default function AdminPage() {
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Admin · GiftSquad';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!auth) {
      setUser(null);
      return;
    }
    return onAuthStateChanged(auth, setUser);
  }, []);

  const signIn = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user')
        setError(`No se pudo iniciar sesión con Google (${e.code}).`);
    }
  };

  if (user === undefined) return <p className='pl-vacio pl-centro'>Cargando</p>;

  if (!user) return <Login error={error} onSignIn={signIn} />;

  return <Panel user={user} />;
}
