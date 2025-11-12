import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ShieldIcon(props: IconProps) {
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
        d="M12 3l8.25 3v6c0 5.25-3.75 9-8.25 9S3.75 17.25 3.75 12V6L12 3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 7.5v6"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h6" />
    </svg>
  );
}
