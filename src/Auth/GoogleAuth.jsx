import React from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

const GoogleAuth = () => {
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("User Info:", user);
      alert(`Welcome ${user.displayName}`);
    } catch (err) {
      console.error("Google Sign-In Error:", err);
      alert("Failed to sign in with Google");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <button
        onClick={handleGoogleLogin}
        className="btn btn-outline btn-primary w-60 flex items-center gap-3"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
          alt="Google Logo"
          className="w-5 h-5"
        />
        Sign in with Google
      </button>
    </div>
  );
};

export default GoogleAuth;
