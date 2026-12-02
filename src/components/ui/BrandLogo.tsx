import { cn } from '../../utils/cn';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 text-white shadow-md shadow-blue-600/25">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M4 18V6L9.5 13L15 6V18"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="7" r="2.3" fill="#FBBF24" />
          <path
            d="M19 12V18"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-base font-extrabold tracking-tight sm:text-lg',
            isLight ? 'text-white' : 'text-slate-900',
          )}
        >
          MAGANG<span className={isLight ? 'text-cyan-300' : 'text-blue-600'}>HUB</span>
        </span>
        <span
          className={cn(
            'mt-0.5 text-[10px] font-bold tracking-[0.2em] uppercase',
            isLight ? 'text-blue-200' : 'text-slate-500',
          )}
        >
          BATCH 3
        </span>
      </div>
    </div>
  );
}
