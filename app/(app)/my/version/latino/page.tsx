import { redirect } from "next/navigation";

// Per ora la scelta della materia e la versione consigliata sono una pagina sola: /my/version
export default function LatinVersionPage() {
  redirect("/my/version");
}
