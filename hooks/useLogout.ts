"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { logout } from "@/lib/auth";

/** «Esci»: chiude la sessione e torna alla pagina pubblica (pagina «Io») */
export function useLogout() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function exit() {
    setBusy(true);
    try {
      await logout();
    } finally {
      router.replace("/");
      router.refresh();
    }
  }

  return { busy, exit };
}
