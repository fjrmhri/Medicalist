import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "./firebase";

// Penjaga sisi klien untuk kenyamanan pengguna. Penegakan akses yang
// sebenarnya ada pada aturan keamanan Firebase (klaim `admin`).
export default function useAdminGuard() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (active) setStatus("denied");
        router.replace("/Login");
        return;
      }
      const token = await user.getIdTokenResult();
      if (token.claims.admin !== true) {
        await signOut(auth);
        if (active) setStatus("denied");
        router.replace("/Login");
        return;
      }
      if (active) setStatus("ready");
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [router]);

  return status;
}
