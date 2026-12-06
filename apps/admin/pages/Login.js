import React, { useState } from "react";
import { useRouter } from "next/router";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { FiLock, FiMail } from "react-icons/fi";

import { auth } from "../lib/firebase";
import styles from "../styles/Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const token = await credential.user.getIdTokenResult(true);
      if (token.claims.admin !== true) {
        await signOut(auth);
        setError("Akun ini tidak memiliki akses admin");
        return;
      }
      router.push("/Dashboard");
    } catch (err) {
      console.error("Gagal memverifikasi login:", err);
      if (err.code === "auth/too-many-requests") {
        setError("Terlalu banyak percobaan, coba lagi beberapa saat");
      } else if (err.code === "auth/network-request-failed") {
        setError("Gagal terhubung ke server");
      } else {
        setError("Email atau password tidak valid");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div>
          <p className={styles.tag}>MedicaList Admin</p>
          <h1>Masuk ke dashboard</h1>
          <p className={styles.subtitle}>
            Gunakan akun resmi untuk mengelola data medis.
          </p>
        </div>
        <form className={styles.form} onSubmit={handleLogin}>
          <label>
            <span>Email</span>
            <div className={styles.inputGroup}>
              <FiMail />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@medicalist.id"
                required
              />
            </div>
          </label>
          <label>
            <span>Password</span>
            <div className={styles.inputGroup}>
              <FiLock />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••"
                required
              />
            </div>
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Memverifikasi..." : "Masuk"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
