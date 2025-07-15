import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  
  signInWithEmailAndPassword,
  
  signInWithPopup,
  signOut
} from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';
import axios from 'axios';

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // signup
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // login
  const signUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // google login
  const signInGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  // logout
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  // 🧩 Watch user state changes
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          // ✅ Save user to DB
          await axios.put('https://the-market-tracker-server.vercel.app/users', {
            name: currentUser.displayName || 'Anonymous',
            email: currentUser.email
          });

          // ✅ Get JWT token
          const res = await axios.post('https://the-market-tracker-server.vercel.app/jwt', {
            email: currentUser.email
          });
          localStorage.setItem('access-token', res.data.token);
        } catch (error) {
          console.error('❌ AuthProvider error:', error);
        } finally {
          setLoading(false);
        }
      } else {
        localStorage.removeItem('access-token');
        setLoading(false);
      }
    });

    return () => unSubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signUser,
    signInGoogle,
    logOut
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
