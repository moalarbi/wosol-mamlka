import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <Wordmark scale="large" />
        <div className="font-en text-[10px] tracking-widest uppercase text-text-light mt-10">
          Page 404 · Not Found
        </div>
        <h1 className="font-en mt-6 text-3xl font-bold text-navy-deep">
          This page is not part of the brief.
        </h1>
        <Link
          href="/"
          className="inline-flex mt-10 font-en text-[11px] tracking-widest uppercase text-navy-deep border border-[color:var(--border)] px-6 py-3 hover:bg-navy-deep hover:text-beige-warm transition-colors"
        >
          Return to Timeline →
        </Link>
      </div>
    </main>
  );
}
