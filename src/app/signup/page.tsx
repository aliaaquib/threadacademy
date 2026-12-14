import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { ...pageMeta("Create a free teacher account · Thread Academy", "Ask for a free Thread Academy teacher account and tell us which subject you want to write.", "/signup"), robots: { index: false } };

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
