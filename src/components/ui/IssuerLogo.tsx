export type IssuerLogoKey =
  | "google"
  | "canva"
  | "cpp"
  | "northrise"
  | "dk-stem";

interface IssuerLogoProps {
  logoKey: IssuerLogoKey;
  logoSrc?: string;
  alt: string;
}

export function IssuerLogo({ logoKey, logoSrc, alt }: IssuerLogoProps) {
  if (logoSrc) {
    return (
        
      <img
        src={logoSrc}
        alt={alt}
        className="h-11 w-11 shrink-0 rounded-lg border border-obsidian-border bg-white object-contain p-1"
      />
    );
  }

  switch (logoKey) {
    case "google":
      return (
        <div
          aria-label={alt}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-obsidian-border bg-white p-2 shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
          </svg>
        </div>
      );

    case "canva":
      return (
        <div
          aria-label={alt}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-[#00C4CC] via-[#3B82F6] to-[#7D2AE8] shadow-sm"
        >
          <span className="font-serif text-[13px] font-bold italic tracking-tight text-white">
            Canva
          </span>
        </div>
      );

    case "cpp":
      return (
        <div
          aria-label={alt}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-[#00599C] font-mono text-xs font-extrabold text-white shadow-sm"
        >
          C++
        </div>
      );

    case "northrise":
      return (
        <div
          aria-label={alt}
          className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border border-sand/30 bg-obsidian-surface text-sand shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"
            />
          </svg>
          <span className="mt-0.5 font-mono text-[8px] font-bold tracking-wider">
            NU
          </span>
        </div>
      );

    case "dk-stem":
      return (
        <div
          aria-label={alt}
          className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border border-sage/40 bg-sage/20 text-sage-light shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 4a3 3 0 110 6 3 3 0 010-6zm0 13c-2.67 0-5-1.34-6-3.36.03-1.99 4-3.09 6-3.09s5.97 1.1 6 3.09C17 17.66 14.67 19 12 19z"
            />
          </svg>
          <span className="mt-0.5 font-mono text-[8px] font-bold tracking-wider">
            STEM
          </span>
        </div>
      );
  }
}