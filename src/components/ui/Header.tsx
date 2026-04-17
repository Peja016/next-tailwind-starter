import Link from "next/link";
import { Flex } from "./Flex";
import { Heading } from "./Heading";

interface HeaderProps {
  readonly className?: string;
}

export function Header({ className = "" }: HeaderProps) {
  return (
    <header className={`border-b border-slate-200 bg-white ${className}`}>
      <Flex className="mx-auto w-full max-w-5xl items-center justify-between px-6 py-4">
        <Heading as="h1" className="text-xl">
          Next Tailwind Starter
        </Heading>
        <Flex className="gap-6">
          <Link
            href="https://github.com/Peja016"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/peja-tan/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </Link>
        </Flex>
      </Flex>
    </header>
  );
}
