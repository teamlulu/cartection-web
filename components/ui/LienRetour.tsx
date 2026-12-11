import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
  href: string;
  children: ReactNode;
}

export default function LienRetour({ href, children }: Props) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center text-accent hover:underline">
      <span aria-hidden="true">←&nbsp;</span>
      {children}
    </Link>
  );
}
