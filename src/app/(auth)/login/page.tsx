"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { loginSchema } from "@/lib/validators";
import { ROLE_DASHBOARD_PATH } from "@/lib/constants";

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            prompt?: string;
            callback: (res: { access_token?: string; error?: string }) => void;
          }) => { requestAccessToken: (opts?: { prompt?: string }) => void };
        };
      };
    };
  }
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [gsiReady, setGsiReady] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;
    if (window.google?.accounts?.oauth2) {
      setGsiReady(true);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existing) {
      existing.addEventListener("load", () => setGsiReady(true));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setGsiReady(true);
    document.body.appendChild(script);
  }, [clientId]);

  const handleGoogleClick = () => {
    if (!clientId || !window.google?.accounts?.oauth2) {
      toast.info("Google Sign-In is still loading. Please try again in a second.");
      return;
    }

    setGoogleBusy(true);
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "openid email profile",
      prompt: "select_account",
      callback: async (response) => {
        if (response.error || !response.access_token) {
          setGoogleBusy(false);
          if (response.error !== "popup_closed_by_user") {
            toast.error("Google sign-in was cancelled or failed.");
          }
          return;
        }
        try {
          const loggedUser = await googleLogin({ accessToken: response.access_token });
          toast.success(`Welcome back, ${loggedUser.name}!`);
          router.push(ROLE_DASHBOARD_PATH[loggedUser.role] || "/dashboard/patient");
        } catch (err) {
          toast.error(err instanceof Error ? err.message : "Google login failed.");
        } finally {
          setGoogleBusy(false);
        }
      },
    });

    tokenClient.requestAccessToken({ prompt: "select_account" });
  };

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

      {clientId && (
        <div className="mt-5">
          <div className="relative my-4 flex items-center justify-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            <span className="bg-white px-3 text-xs text-slate-400 dark:bg-slate-900">OR</span>
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <button
            type="button"
            disabled={googleBusy || !gsiReady}
            onClick={handleGoogleClick}
            className="cs-btn-secondary w-full py-2.5"
          >
            <GoogleIcon />
            {googleBusy ? "Opening Google..." : "Continue with Google"}
          </button>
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
