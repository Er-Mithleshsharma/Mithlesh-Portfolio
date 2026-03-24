import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Mithlesh Sharma — Product Engineer with 1.5+ years experience. React, React Native, Node.js, TypeScript, AWS Certified Developer. B.Tech CS, 7.8 CGPA.",
  alternates: { canonical: "/resume" },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
