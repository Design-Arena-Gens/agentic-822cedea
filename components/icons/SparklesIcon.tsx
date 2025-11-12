import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function SparklesIcon(props: IconProps) {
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
        d="M9 7l1.125 3.375L13.5 11l-3.375.625L9 15l-.625-3.375L5 11l3.375-.625L9 7zM18 4l.75 2.25L21 7l-2.25.75L18 10l-.75-2.25L15 7l2.25-.75L18 4zM18 13l.375 1.125L19.5 15l-1.125.375L18 16.5l-.375-1.125L16.5 15l1.125-.375L18 13z"
      />
    </svg>
  );
}
