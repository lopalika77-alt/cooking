import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function HomePage({ children }: Props) {
  return <div className="home-page">{children}</div>;
}