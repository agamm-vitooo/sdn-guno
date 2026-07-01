import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  updateProfile,
  type User,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

export const authService = {
  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  },

  register(email: string, password: string, displayName: string) {
    return createUserWithEmailAndPassword(auth, email, password).then(
      (userCredential) => {
        if (displayName) {
          return updateProfile(userCredential.user, { displayName }).then(
            () => userCredential
          );
        }
        return userCredential;
      }
    );
  },

  logout() {
    return signOut(auth);
  },

  currentUser() {
    return auth.currentUser;
  },

  onAuthChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },

  refreshToken() {
    const user = auth.currentUser;
    if (user) {
      return user.getIdToken(true);
    }
    return Promise.reject(new Error("No user logged in"));
  },
};
