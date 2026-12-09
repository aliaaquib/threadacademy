import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { ...pageMeta("Sign in · Thread Academy", "Sign in to Thread Academy to pick up where you left off.", "/signin"), robots: { index: false } };

export default function SignInPage() {
  return <AuthForm mode="signin" />;
}
