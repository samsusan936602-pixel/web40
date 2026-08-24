import { LoginForm } from "@/components/auth/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to your SOLEDEPT account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
