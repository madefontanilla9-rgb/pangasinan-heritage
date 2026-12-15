import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-white/80">
      <div aria-hidden="true" className="h-1 bg-gold" />
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-8 text-sm sm:flex-row sm:justify-between">
        <p><span className="font-display text-gold">Pamana</span> · A catalogue of Pangasinan heritage</p>
        <p><Link href="/credits/" className="text-gold underline underline-offset-4">Photo credits</Link> · Fontanilla, Madelaine · Elective 4</p>
      </div>
    </footer>
  );
}
