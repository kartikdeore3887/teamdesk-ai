
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Loader2,
  User,
  Mail,
  LockKeyhole,
  Building2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { useAuth } from "../contexts/AuthContext";

type OrganizationMode = "company" | "personal";

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  organizationName: string;
  organizationMode: OrganizationMode;
}

interface ApiErrorResponse {
  message?: string;
}

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    organizationName: "",
    organizationMode: "company",
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    if (formData.name.trim().length < 2) {
      toast.error("Name must contain at least 2 characters");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must contain at least 8 characters");
      return;
    }

    if (formData.password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.organizationName.trim().length < 2) {
      toast.error("Organization name must contain at least 2 characters");
      return;
    }

    const payload: RegisterFormData = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      organizationName: formData.organizationName.trim(),
    };

    try {
      setSubmitting(true);

      await register(payload);

      toast.success("Account created successfully!");

      navigate("/login", { replace: true });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<ApiErrorResponse>;

      const message =
        axiosError.response?.data?.message ||
        (error instanceof Error ? error.message : null) ||
        "Registration failed. Please try again.";

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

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
                YOUR SMART WORKSPACE STARTS HERE
              </span>

              <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[1.15] tracking-tight xl:text-5xl">
                Work smarter.
                <br />
                Manage better.
                <br />
                <span className="text-blue-300">
                  Grow faster.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-blue-100/70 xl:text-base">
                Bring your team, tasks and AI-powered productivity
                into one intelligent workspace.
              </p>
            </div>

            {/* FEATURES */}
            <div className="mt-9 space-y-4">

              {[
                "Manage your organization in one place",
                "Collaborate with your entire team",
                "Make smarter decisions with AI",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="shrink-0 text-blue-300" />
                  <span className="text-sm text-blue-100">{item}</span>
                </div>
              ))}

            </div>
          </div>

          {/* FOOTER */}
          <div className="relative z-10 border-t border-white/10 pt-4">
            <p className="text-[11px] text-blue-200/60">
              © 2026 TeamDesk AI. All rights reserved.
            </p>
          </div>

        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="flex items-center justify-center px-5 py-6 sm:px-8 lg:px-8 xl:px-12">

          <div className="w-full max-w-lg">

            {/* MOBILE BRANDING */}
            <div className="mb-5 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Sparkles size={21} />
              </div>

              <h1 className="text-xl font-bold text-slate-900">
                TeamDesk AI
              </h1>
            </div>

            {/* HEADING */}
            <div className="mb-5">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-600">
                <Sparkles size={13} />
                GET STARTED FOR FREE
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-5 text-slate-500">
                Create your workspace and start managing your team
                with TeamDesk AI.
              </p>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-3.5">

              {/* FULL NAME */}
              <div>
                <label className={labelClass}>Full Name</label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className={labelClass}>Email Address</label>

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

              {/* PASSWORD GRID */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

                {/* PASSWORD */}
                <div>
                  <label className={labelClass}>Password</label>

                  <div className="relative">
                    <LockKeyhole
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      className={`${inputClass} pr-10`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className={labelClass}>Confirm Password</label>

                  <div className="relative">
                    <LockKeyhole
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      required
                      autoComplete="new-password"
                      className={`${inputClass} pr-10`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </div>

              </div>

              <p className="-mt-2 text-[11px] text-slate-400">
                Password must contain at least 8 characters.
              </p>

              {/* ORGANIZATION NAME */}
              <div>
                <label className={labelClass}>Organization Name</label>

                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    placeholder="Enter your organization name"
                    required
                    minLength={2}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* ORGANIZATION TYPE */}
              <div>
                <label className={labelClass}>Workspace Type</label>

                <div className="relative">
                  <BriefcaseBusiness
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="organizationMode"
                    value={formData.organizationMode}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none cursor-pointer`}
                  >
                    <option value="company">Company</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={submitting}
                className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

            </form>

            {/* LOGIN LINK */}
            <div className="mt-5 border-t border-slate-100 pt-4 text-center">

              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  Sign in
                </Link>
              </p>

              <p className="mt-3 text-[11px] leading-4 text-slate-400">
                By creating an account, you agree to our Terms of Service
                and Privacy Policy.
              </p>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
