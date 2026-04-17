import Link from "next/link";
import { Flex } from "./Flex";
import { Box } from "./Box";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <Box className="mx-auto w-full max-w-5xl px-6 py-8 shadow-none">
        <Flex className="flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            © {currentYear} Peja Tan. All rights reserved.
          </div>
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
      </Box>
    </footer>
  );
}
