import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { ...pageMeta("Teacher sign in · Thread Academy", "Teachers: sign in to Thread Academy to write your lessons, quizzes and flashcards.", "/signin"), robots: { index: false } };

export default function SignInPage() {
  return <AuthForm mode="signin" />;
}
