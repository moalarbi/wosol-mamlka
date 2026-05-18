import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[color:var(--border)] bg-white-soft">
      <div className="editorial-wrap py-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <Wordmark scale="small" />
        <div className="font-en text-[10.5px] tracking-widest uppercase text-text-light text-center md:text-end">
          WOSOL · Mamlka · Fast-Track Plan · 6-Week Timeline
        </div>
      </div>
    </footer>
  );
}
