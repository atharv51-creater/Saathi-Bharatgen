export function BrandEmblem() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2d5016] text-white shadow-sm dark:bg-[#3f6f20]">
      <svg
        viewBox="0 0 32 32"
        className="emblem-ring h-5 w-5"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 4C11.58 4 8 7.58 8 12C8 17.5 16 26 16 26C16 26 24 17.5 24 12C24 7.58 20.42 4 16 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12" r="3" fill="#d4af37" />
      </svg>
    </span>
  );
}
