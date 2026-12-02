import logoBpnSampang from '../../assets/icons/logo-bpn-sampang.jpg';
import logoMaganghub from '../../assets/icons/logo-maganghub.png';
import { cn } from '../../utils/cn';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className={cn('inline-flex items-center gap-2 select-none sm:gap-3', className)}>
      <div className="flex items-center gap-1.5">
        <img
          src={logoBpnSampang}
          alt="Logo Kantor Pertanahan Kabupaten Sampang"
          className="h-8 w-8 shrink-0 rounded-full object-cover shadow-sm ring-1 ring-slate-200/80 sm:h-10 sm:w-10"
        />
        <img
          src={logoMaganghub}
          alt="Logo MagangHub Kemnaker"
          className="h-8 w-8 shrink-0 rounded-xl bg-white object-contain p-0.5 shadow-sm ring-1 ring-slate-200/80 sm:h-10 sm:w-10"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-sm font-extrabold tracking-tight sm:text-lg',
            isLight ? 'text-white' : 'text-slate-900',
          )}
        >
          MAGANG<span className={isLight ? 'text-cyan-300' : 'text-blue-600'}>HUB</span>
        </span>
        <span
          className={cn(
            'mt-0.5 text-[9px] font-bold tracking-[0.18em] uppercase sm:text-[10px] sm:tracking-[0.2em]',
            isLight ? 'text-blue-200' : 'text-slate-500',
          )}
        >
          BATCH 3
        </span>
      </div>
    </div>
  );
}
