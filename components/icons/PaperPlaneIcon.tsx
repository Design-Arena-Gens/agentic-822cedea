import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function PaperPlaneIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 12L3 4l18 8-18 8 2.25-5.625M6 12l11.25 0"
      />
    </svg>
  );
}
