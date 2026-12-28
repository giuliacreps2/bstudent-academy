"use client";

import { LogOut, Sparkles, Wrench } from "lucide-react";
import { Button } from "@/components/journal/Button";
import { useLogout } from "@/hooks/useLogout";

/** «Avatar», «Admin» (solo ADMIN) ed «Esci» nella pagina «Io», solo sul telefono: da 768px stanno nella lista «Io» della barra */
export function AccountActions({ showAdminLink }: { showAdminLink: boolean }) {
  const { busy, exit } = useLogout();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button href="/my/character" variant="secondary">
        <Sparkles aria-hidden="true" className="size-5" />
        Avatar
      </Button>
      {showAdminLink && (
        <Button href="/admin" variant="secondary">
          <Wrench aria-hidden="true" className="size-5" />
          Admin
        </Button>
      )}
      <Button variant="secondary" onClick={exit} disabled={busy} aria-busy={busy}>
        <LogOut aria-hidden="true" className="size-5" />
        {busy ? "Esco…" : "Esci"}
      </Button>
    </div>
  );
}
