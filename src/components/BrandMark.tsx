import hiwaLogo from "@/assets/hiwa-logo.webp";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "light" | "dark";
}

const sizeMap = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const BrandMark = ({ size = "md", showText = true, variant = "light" }: BrandMarkProps) => {
  const isDarkSurface = variant === "dark";

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${sizeMap[size]} rounded-full overflow-hidden flex-shrink-0 bg-teal-500 ${
          isDarkSurface ? "ring-1 ring-teal-300/60" : "ring-1 ring-teal-500/40"
        }`}
      >
        <img
          src={hiwaLogo}
          alt=""
          aria-hidden="true"
          width={48}
          height={48}
          className="w-full h-full object-cover scale-[1.06]"
        />
      </div>
      {showText && (
        <div className="leading-none">
          <span
            className={`font-display text-lg sm:text-xl font-semibold tracking-tight block ${
              isDarkSurface ? "text-primary-foreground" : "text-ink-900"
            }`}
          >
            Hiwa
          </span>
          <span
            className={`block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] mt-0.5 ${
              isDarkSurface ? "text-teal-200" : "text-teal-700"
            }`}
          >
            Manpower Solutions
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandMark;
