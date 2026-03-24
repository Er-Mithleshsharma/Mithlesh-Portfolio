import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { TechStack } from "@/components/TechStack";
import { TypingEffect } from "@/components/TypingEffect";
import { CredlyBadges } from "@/components/CredlyBadges";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mithlesh Sharma | Full-Stack Product Engineer | React, Node.js, AWS",
  description:
    "Full-stack product engineer with 1.5+ years building web & mobile apps for 10,000+ users. React, React Native, Node.js, TypeScript, AWS Certified. View projects and hire me.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Container>
      <span className="text-4xl">👋</span>
      <Heading className="font-black">
        Hello there! I&apos;m Mithlesh
      </Heading>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-2 whitespace-nowrap"
      >
        I&apos;m a <TypingEffect />
      </Heading>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m a full-stack developer that loves{" "}
        <Highlight>building products</Highlight> and web apps that can impact
        millions of lives
      </Paragraph>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m currently working with{" "}
        <Highlight>ATOBIC TECHNOLOGIES PRIVATE LIMITED</Highlight> as Associate
        Product Engineer and I have worked with other companies like{" "}
        <Highlight>ESSAYCHECKER</Highlight> as a full-stack developer where I am
        building scalable web apps that are performance optimized and good
        looking.
      </Paragraph>

      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        What I&apos;ve been working on
      </Heading>
      <Products />
      <TechStack />

      {/* GitHub Activity */}
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        GitHub Activity
      </Heading>

      {/* Work GitHub */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium text-neutral-700">Work</span>
          <span className="text-xs text-neutral-400">@mithlesh-atobic</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://ghchart.rshah.org/mithlesh-atobic"
          alt="Mithlesh Sharma work GitHub contribution chart showing coding activity"
          className="w-full rounded-lg"
          loading="lazy"
        />
      </div>

      {/* Certifications & Badges */}
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        🏅 Certifications &amp; Badges
      </Heading>
      <CredlyBadges />

      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        🌱 Currently Exploring
      </Heading>
      <div className="flex flex-wrap gap-3">
        {[
          "System Design",
          "AWS Solutions Architect",
          "React Server Components",
          "React Native New Architecture",
          "TypeScript Advanced Patterns",
        ].map((topic) => (
          <span
            key={topic}
            className="text-sm bg-sky-50 text-sky-700 px-3 py-1.5 rounded-full border border-sky-100"
          >
            {topic}
          </span>
        ))}
      </div>
    </Container>
  );
}
