import type { ReactNode } from "react";

/** Comment-style section heading, like a shell script divider. */
export function Heading({ children }: { children: ReactNode }) {
  return (
    <h1 className="mb-4 text-gb-gray">
      <span className="text-gb-orange">#</span> {children}
    </h1>
  );
}
