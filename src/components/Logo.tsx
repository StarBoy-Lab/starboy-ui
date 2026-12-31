import { cn } from "@/lib/cn";

/** Placeholder mark. The original mascot and logo artwork are not included. */
export function Logo({
  size = 32,
  className,
  santa = false,
  newyear = false,
}: {
  size?: number;
  className?: string;
  santa?: boolean;
  newyear?: boolean;
}) {
  const fill = newyear ? "#f1d38a" : santa ? "#f87171" : "#22d3ee";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#0f172a" stroke={fill} strokeWidth="2" />
      <path d="M16 6.5 18.2 13h6.6l-5.3 3.9 2 6.4L16 19.4l-5.5 3.9 2-6.4L7.2 13h6.6z" fill={fill} />
    </svg>
  );
}
