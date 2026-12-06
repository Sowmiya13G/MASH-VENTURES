const press =
  "transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-offset-4";

export const btnPrimary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mash-red px-6 text-sm font-semibold text-white hover:bg-[#e0061a] ${press}`;

export const btnGhost = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white hover:border-white/60 hover:bg-white/[0.06] ${press}`;

export const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
