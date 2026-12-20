import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut
} from 'firebase/auth';

import { auth, googleProvider } from '../firebase';

// Register using email and password
export async function registerWithEmail(name, email, password) {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(result.user, {
    displayName: name.trim()
  });

  await sendEmailVerification(result.user);

  // Sign out until the user verifies their email.
  await signOut(auth);

  return result.user;
}

// Sign in using email and password
export async function loginWithEmail(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  if (!result.user.emailVerified) {
    await signOut(auth);

    const error = new Error(
      'Please verify your email address before signing in.'
    );

    error.code = 'auth/email-not-verified';
    throw error;
  }

  return result.user;
}

// Sign in using Google
export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);

  return result.user;
}

// Send password reset email
export async function resetUserPassword(email) {
  return await sendPasswordResetEmail(auth, email);
}

// Sign out
export async function logoutUser() {
  return await signOut(auth);
}