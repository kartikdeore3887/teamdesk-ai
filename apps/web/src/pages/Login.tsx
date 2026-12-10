
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  LockKeyhole,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { useAuth } from "../contexts/AuthContext";

interface LoginFormData {
  email: string;
  password: string;
}

interface ApiErrorResponse {
  message?: string;
}

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    try {
      setSubmitting(true);

      await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      toast.success("Login successful!");
      navigate("/dashboard", { replace: true });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<ApiErrorResponse>;

      const message =
        axiosError.response?.data?.message ||
        (error instanceof Error ? error.message : null) ||
        "Login failed";

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const labelClass =
    "mb-1.5 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#f4f7fc] p-3 sm:p-4 lg:p-5">

      <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-7xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-200/70 lg:min-h-[calc(100vh-40px)] lg:grid-cols-2">

        {/* LEFT BRANDING PANEL */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#101c40] via-[#142b59] to-[#174b91] p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-10">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10">

            {/* LOGO */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur">
                <Sparkles size={23} className="text-blue-300" />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  TeamDesk AI
                </h1>

                <p className="text-[10px] tracking-widest text-blue-200">
                  SMART WORKSPACE PLATFORM
                </p>
              </div>
            </div>

            {/* BRAND CONTENT */}
            <div className="mt-14 xl:mt-16">

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-[11px] font-semibold text-blue-200">
                <Sparkles size={13} />
                WELCOME BACK TO YOUR WORKSPACE
              </span>

              <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[1.15] tracking-tight xl:text-5xl">
                Welcome back.
                <br />
                Stay focused.
                <br />
                <span className="text-blue-300">
                  Keep growing.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-blue-100/70 xl:text-base">
                Your team, tasks and AI-powered workspace are
                waiting for you. Continue where you left off.
              </p>

            </div>

            {/* FEATURES */}
            <div className="mt-9 space-y-4">

              {[
                {
                  icon: ShieldCheck,
                  text: "Secure access to your workspace",
                },
                {
                  icon: Zap,
                  text: "Boost productivity with AI",
                },
                {
                  icon: CheckCircle2,
                  text: "Stay connected with your team",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <Icon size={18} className="shrink-0 text-blue-300" />
                    <span className="text-sm text-blue-100">
                      {item.text}
                    </span>
                  </div>
                );
              })}

            </div>

          </div>

          {/* FOOTER */}
          <div className="relative z-10 border-t border-white/10 pt-4">
            <p className="text-[11px] text-blue-200/60">
              © 2026 TeamDesk AI. All rights reserved.
            </p>
          </div>

        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="flex items-center justify-center px-5 py-6 sm:px-8 lg:px-8 xl:px-12">

          <div className="w-full max-w-lg">

            {/* MOBILE BRANDING */}
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Sparkles size={21} />
              </div>

              <h1 className="text-xl font-bold text-slate-900">
                TeamDesk AI
              </h1>
            </div>

            {/* HEADING */}
            <div className="mb-8">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-600">
                <Sparkles size={13} />
                WELCOME BACK
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your credentials to access your TeamDesk AI workspace.
              </p>

            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className={labelClass}>
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className={labelClass}>
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className={`${inputClass} pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={submitting}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Logging in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

            </form>

            {/* REGISTER LINK */}
            <div className="mt-8 border-t border-slate-100 pt-5 text-center">

              <p className="text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  Create Account
                </Link>
              </p>

              <p className="mt-4 text-xs text-slate-400">
                Securely access your workspace with TeamDesk AI.
              </p>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
