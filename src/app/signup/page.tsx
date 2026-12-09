import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { ...pageMeta("Create a free account · Thread Academy", "Create a free Thread Academy account to save your progress and vote for new subjects.", "/signup"), robots: { index: false } };

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
