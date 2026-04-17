import { Box, Button, Flex, Heading, Input, Link, Text } from "@/components/ui";

export default function Home() {
  return (
    <main className="px-6 py-16 text-slate-900">
      <Flex className="mx-auto w-full max-w-5xl flex-col gap-8">
        <Box className="p-8 shadow-sm">
          <Heading as="h1">Welcome to Next + Tailwind css starter</Heading>
          <Text color="muted" className="mt-3 max-w-2xl">
            Next.js App Router + Tailwind CSS baseline, now with reusable
            primitives so you can ship screens instead of rewriting wrappers.
          </Text>
          <Flex className="mt-6 flex-wrap gap-3">
            <Button>Start Building</Button>
            <Button variant="secondary">Design Tokens</Button>
            <Link href="https://nextjs.org/docs/app" newTab>
              Read App Router Docs
            </Link>
          </Flex>
        </Box>

        <Box className="p-8">
          <Heading as="h2">About Me</Heading>
          <Text color="muted" className="mt-2">
            I'm a passionate developer focused on creating beautiful and
            functional web applications.
          </Text>
          <Text className="mt-4">
            With experience in modern web technologies like Next.js, React, and
            Tailwind CSS, I love building projects that make a difference.
          </Text>
        </Box>

        <Box className="p-8">
          <Heading as="h2">Component Playground</Heading>
          <Text color="muted" className="mt-2">
            Small, typed building blocks for daily UI work.
          </Text>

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

        <Box className="p-8">
          <Heading as="h2">Skills & Experience</Heading>
          <Text color="muted" className="mt-2">
            Specialized in modern web development and best practices.
          </Text>
          <Flex className="mt-4 flex-wrap gap-2">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Web Design",
            ].map((skill) => (
              <Box
                key={skill}
                className="rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {skill}
              </Box>
            ))}
          </Flex>
        </Box>

        <Box className="p-8">
          <Heading as="h2">Get In Touch</Heading>
          <Text color="muted" className="mt-2">
            Have a project in mind or want to collaborate? Let's talk!
          </Text>
          <Flex className="mt-6 gap-4">
            <Link href="https://github.com/Peja016" newTab>
              <Button variant="secondary">GitHub</Button>
            </Link>
            <Link href="https://www.linkedin.com/in/peja-tan/" newTab>
              <Button variant="secondary">LinkedIn</Button>
            </Link>
          </Flex>
        </Box>
      </Flex>
    </main>
  );
}
