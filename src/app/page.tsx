import { Box, Button, Flex, Heading, Input, Link } from "@/components/ui";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <Flex className="mx-auto w-full max-w-5xl flex-col gap-6">
        <Box className="p-8 shadow-sm">
          <Heading as="h1">Clean Starter</Heading>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Next.js App Router + Tailwind CSS baseline, now with reusable
            primitives so you can ship screens instead of rewriting wrappers.
          </p>
          <Flex className="mt-6 flex-wrap gap-3">
            <Button>Start Building</Button>
            <Button variant="secondary">Design Tokens</Button>
            <Link href="https://nextjs.org/docs/app" newTab>
              Read App Router Docs
            </Link>
          </Flex>
        </Box>

        <Box className="p-8">
          <Heading as="h2">Component Playground</Heading>
          <p className="mt-2 text-sm text-slate-600">
            Small, typed building blocks for daily UI work.
          </p>

          <Flex className="mt-6 flex-col gap-4 sm:flex-row sm:items-end">
            <Box className="flex-1 border-0 p-0 shadow-none">
              <label
                htmlFor="starter-input"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Quick Input
              </label>
              <Input id="starter-input" placeholder="Type here..." />
            </Box>
            <Button variant="secondary">Save Draft</Button>
            <Button variant="ghost">Reset</Button>
          </Flex>
        </Box>
      </Flex>
    </main>
  );
}
