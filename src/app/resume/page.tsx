"use client";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { motion } from "framer-motion";

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export default function ResumePage() {
  return (
    <Container>
      {/* Header */}
      <motion.div {...fade} transition={{ duration: 0.4 }} className="mb-12">
        <Heading className="font-black text-4xl">Mithlesh Sharma</Heading>
        <p className="text-sky-600 font-medium text-sm mt-1">
          Product Engineer · Full-Stack · React Native
        </p>
        <p className="text-neutral-400 text-xs mt-2">
          Jalandhar, Punjab ·{" "}
          <a href="https://www.linkedin.com/in/ermithleshsharma/" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:underline">LinkedIn</a>
          {" · "}
          <a href="https://github.com/Er-Mithleshsharma" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:underline">GitHub</a>
        </p>
      </motion.div>

      {/* Summary */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.05 }} className="mb-12">
        <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">
          Product engineer with 1.5+ years of experience shipping web and mobile
          apps used by <span className="font-semibold text-neutral-800">10,000+ users</span>.
          {" "}Built cross-platform mobile apps, enterprise SaaS platforms, and
          AI-powered tools across React, React Native, Node.js, and AWS.
          AWS Certified Developer – Associate.
        </p>
      </motion.div>

      {/* Skills */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.1 }} className="mb-12">
        <SectionLabel>Skills</SectionLabel>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {[
            "TypeScript", "React.js", "Next.js", "React Native", "Expo",
            "Node.js", "Express.js", "Spring Boot", "Python", "MongoDB",
            "Redux Toolkit", "React Query", "Tailwind CSS",
            "AWS (Cognito, S3, Lambda, Amplify, API Gateway)",
            "Docker", "Socket.io", "Vitest", "Git",
          ].map((s) => (
            <span key={s} className="text-xs text-neutral-600 bg-neutral-50 border border-neutral-100 px-2 py-0.5 rounded">
              {s}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Experience */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.15 }} className="mb-12">
        <SectionLabel>Experience</SectionLabel>

        {/* Atobic */}
        <div className="mt-6 mb-10">
          <RoleHeader
            role="Associate Software Product Engineer"
            company="Atobic Technologies Pvt. Ltd."
            period="Mar 2025 – Present"
            location="Hyderabad"
            current
          />
          <ul className="mt-3 space-y-2.5">
            <Bullet>
              Shipped <strong>3 production products</strong> in under 6 months:
              a cross-platform mobile app, an enterprise AI surveillance platform,
              and a government citizen services prototype.
            </Bullet>
            <Bullet>
              Worked across the full stack (React Native, React.js, Spring Boot,
              Python, and AWS), owning features end-to-end from design to
              deployment.
            </Bullet>
            <Bullet>
              Reduced backend API latency by implementing a caching layer for
              vector embeddings and resolved critical multi-threading bugs in
              production pipelines.
            </Bullet>
            <Bullet>
              Established a testing culture by setting up Vitest + RTL + MSW framework
              with <strong>84 tests (82% unit / 18% integration)</strong> on a
              codebase that previously had zero test coverage.
            </Bullet>
            <Bullet>
              Collaborated directly with government stakeholders to prototype a
              WhatsApp-based citizen services flow for the Uttarakhand Government.
            </Bullet>
          </ul>
        </div>

        {/* EssayChecker */}
        <div>
          <RoleHeader
            role="Web Developer Intern"
            company="EssayChecker.ai"
            period="Apr 2024 – Feb 2025"
            location="Jalandhar"
          />
          <ul className="mt-3 space-y-2.5">
            <Bullet>
              Redesigned the Mock Test platform into dynamic tables,{" "}
              <strong>improved UX for 10,000+ active users</strong>.
            </Bullet>
            <Bullet>
              Developed full-length interactive IELTS Listening & Reading tests,{" "}
              <strong>utilized by 3,000+ students</strong> with real-time audio
              integration.
            </Bullet>
            <Bullet>
              Built an <strong>AI-driven essay feedback tool</strong> with
              modular step-by-step improvement (intro → cohesion → grammar →
              lexical resources).
            </Bullet>
            <Bullet>
              Integrated <strong>Razorpay payments</strong> and built a
              multi-account B2B API management system with usage analytics.
            </Bullet>
            <Bullet>
              Led development of a <strong>Teacher App</strong> (Next.js) with
              secure session-tracked exam links and strict submission flows.
            </Bullet>
          </ul>
        </div>
      </motion.div>

      {/* Projects */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.2 }} className="mb-12">
        <SectionLabel>Projects</SectionLabel>
        <div className="mt-6 space-y-6">
          <ProjectBlock
            name="SportsFan360"
            tech="React Native · Expo · Redux Toolkit · AWS · HLS.js · TypeScript"
            link="https://sportsfan360.com/"
          >
            Cross-platform cricket fan app with real-time auction bidding,
            live video streaming, social feeds with optimistic UI, and
            community chat. <strong>9 API service modules</strong>, presigned
            URL media pipeline, file-based routing with typed routes.
          </ProjectBlock>

          <ProjectBlock
            name="AI Security Surveillance Platform"
            tech="React 18 · TypeScript · Spring Boot · Python · Vite · React Query · AWS Cognito · MediaPipe · Docker"
            nda
          >
            Enterprise SaaS with real-time camera health monitoring, zone-based
            access control, and facial recognition onboarding (MediaPipe liveness
            detection). Built <strong>Spring Boot APIs</strong> for ticket and zone
            management. Wrote <strong>Python services</strong> to cache vector
            embeddings, reducing redundant top-K search latency. Fixed a
            multi-threading bug where evidence videos weren&apos;t generated (insufficient
            frames) while tickets were created on a separate thread.{" "}
            <strong>Automated tests</strong> with MSW-based API mocking.
          </ProjectBlock>

          <ProjectBlock
            name="SparkUp"
            tech="React.js · Node.js · MongoDB · AWS EC2 · Socket.io · Razorpay · Nginx"
            link="https://sparkup.space/"
          >
            Full-stack networking platform with real-time Socket.io chat,
            JWT auth, Razorpay premium subscriptions, and Cloudinary media.
            Deployed on <strong>AWS EC2 with PM2 + Nginx</strong>.
          </ProjectBlock>

          <ProjectBlock
            name="MovieMentor"
            tech="React.js · Firebase · OpenAI API · Tailwind CSS · TMDB API"
            link="https://movie-mentor.netlify.app/"
          >
            AI-powered movie discovery with GPT search. Optimized prompts to{" "}
            <strong>&lt;$0.0001 per API call</strong>. Firebase auth,
            multi-language support, lazy loading for 93+ Lighthouse score.
          </ProjectBlock>
        </div>
      </motion.div>

      {/* Certifications & Achievements */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.25 }} className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <SectionLabel>Certifications</SectionLabel>
          <ul className="mt-4 space-y-2">
            <li className="text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
              🏆 AWS Certified Developer – Associate
            </li>
            <CertLine>React JS – Complete Guide for Frontend</CertLine>
            <CertLine>Version Control with Git</CertLine>
            <CertLine>DSA Foundation in C++</CertLine>
          </ul>
        </div>
        <div>
          <SectionLabel>Achievements</SectionLabel>
          <ul className="mt-4 space-y-2">
            <AchLine>🥇 Institute Rank 1 on GeeksForGeeks</AchLine>
            <AchLine>⭐ 5-star coder on HackerRank</AchLine>
            <AchLine>🧠 300+ DSA problems solved (LeetCode & GFG)</AchLine>
            <AchLine>🌟 81+ stars on GitHub</AchLine>
          </ul>
        </div>
      </motion.div>

      {/* Education */}
      <motion.div {...fade} transition={{ duration: 0.4, delay: 0.3 }} className="mb-12">
        <SectionLabel>Education</SectionLabel>
        <div className="mt-4">
          <p className="text-sm font-semibold text-neutral-800">
            B.Tech Computer Science, 7.8 CGPA
          </p>
          <p className="text-xs text-neutral-500">
            Apeejay Institute of Management Engineering & Technical Campus · 2021–2025
          </p>
        </div>
      </motion.div>
    </Container>
  );
}

/* ── Reusable pieces ── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
        {children}
      </h2>
      <div className="flex-1 h-px bg-neutral-100" />
    </div>
  );
}

function RoleHeader({
  role, company, period, location, current,
}: {
  role: string; company: string; period: string; location: string; current?: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <h3 className="text-sm font-bold text-neutral-800">{role}</h3>
        <p className="text-sm text-sky-600 font-medium">{company}</p>
      </div>
      <p className="text-xs text-neutral-400 mt-1 sm:mt-0 whitespace-nowrap">
        {period} · {location}
        {current && (
          <span className="ml-2 text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">
            NOW
          </span>
        )}
      </p>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-sm text-neutral-600 leading-relaxed flex gap-2">
      <span className="text-sky-400 mt-0.5 flex-shrink-0">▸</span>
      <span>{children}</span>
    </li>
  );
}

function ProjectBlock({
  name, tech, link, nda, children,
}: {
  name: string; tech: string; link?: string; nda?: boolean; children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-bold text-neutral-800">{name}</h3>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-sky-500 hover:underline">
            Live ↗
          </a>
        )}
        {nda && <span className="text-[10px] text-neutral-400 border border-neutral-200 px-1.5 py-0.5 rounded">NDA</span>}
      </div>
      <p className="text-[11px] text-neutral-400 mt-0.5 mb-1.5">{tech}</p>
      <p className="text-sm text-neutral-600 leading-relaxed">{children}</p>
    </div>
  );
}

function CertLine({ children }: { children: React.ReactNode }) {
  return <li className="text-sm text-neutral-600 pl-1">· {children}</li>;
}

function AchLine({ children }: { children: React.ReactNode }) {
  return <li className="text-sm text-neutral-600">{children}</li>;
}
