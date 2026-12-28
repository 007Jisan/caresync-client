"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { loginSchema } from "@/lib/validators";
import { ROLE_DASHBOARD_PATH } from "@/lib/constants";

declare global {
  interface Window {
    __caresyncGsiInitialized?: boolean;
    google?: {
      accounts?: {
        id?: {
          initialize: (config: { client_id: string; callback: (res: { credential: string }) => void }) => void;
          renderButton: (el: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) return;

    const renderGoogleButton = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      if (!window.__caresyncGsiInitialized) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response) => {
            try {
              const loggedUser = await googleLogin(response.credential);
              toast.success(`Welcome back, ${loggedUser.name}!`);
              router.push(ROLE_DASHBOARD_PATH[loggedUser.role] || "/dashboard/patient");
            } catch (err) {
              toast.error(err instanceof Error ? err.message : "Google login failed.");
            }
          },
        });
        window.__caresyncGsiInitialized = true;
      }
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        width: "360",
      });
    };

    if (window.google?.accounts?.id) {
      renderGoogleButton();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = renderGoogleButton;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [googleLogin, router]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please check your credentials.");
      return;
    }

    setSubmitting(true);
    try {
      const loggedUser = await login(parsed.data.email, parsed.data.password);
      toast.success(`Welcome back, ${loggedUser.name}!`);
      router.push(ROLE_DASHBOARD_PATH[loggedUser.role] || "/dashboard/patient");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cs-card w-full max-w-md p-8 shadow-xl">
      <div className="text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Sign in to CareSync
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Access your appointments, clinic queue, or admin console.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="cs-input pl-9"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="cs-input pl-9 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button type="submit" disabled={submitting} className="cs-btn-primary w-full py-3">
          {submitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
        <div className="mt-5">
          <div className="relative my-4 flex items-center justify-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            <span className="bg-white px-3 text-xs text-slate-400 dark:bg-slate-900">OR</span>
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <div ref={googleBtnRef} className="flex justify-center" />
        </div>
      )}

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        New to CareSync?{" "}
        <Link href="/register" className="font-semibold text-teal-700 hover:underline dark:text-teal-400">
          Create an account
        </Link>
      </p>
    </div>
  );
}
