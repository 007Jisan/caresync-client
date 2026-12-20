"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Stethoscope, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { registerSchema } from "@/lib/validators";
import { ROLE_DASHBOARD_PATH } from "@/lib/constants";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [role, setRole] = useState<"user" | "operator">("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [departmentName, setDepartmentName] = useState("Cardiology");
  const [specialization, setSpecialization] = useState("");
  const [clinicAffiliation, setClinicAffiliation] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [locationCity, setLocationCity] = useState("Dhaka");
  const [baseConsultationFee, setBaseConsultationFee] = useState("1000");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      name,
      email,
      password,
      role,
      avatarUrl,
      ...(role === "operator"
        ? {
            departmentName,
            specialization,
            clinicAffiliation,
            registrationNumber,
            locationCity,
            baseConsultationFee: Number(baseConsultationFee) || 1000,
          }
        : {}),
    };

    const parsed = registerSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please review the form fields.");
      return;
    }

    setSubmitting(true);
    try {
      const user = await register(parsed.data);
      toast.success(
        role === "operator"
          ? "Specialist account created! Verification is pending admin approval."
          : `Welcome to CareSync, ${user.name}!`
      );
      router.push(ROLE_DASHBOARD_PATH[user.role] || "/dashboard/patient");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cs-card w-full max-w-xl p-8 shadow-xl">
      <div className="text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Create your CareSync account
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Join as a patient or register as a medical specialist / clinic provider.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setRole("user")}
          className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
            role === "user"
              ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300"
              : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          }`}
        >
          <User className="h-4 w-4" />
          Patient
        </button>
        <button
          type="button"
          onClick={() => setRole("operator")}
          className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
            role === "operator"
              ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300"
              : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          }`}
        >
          <Stethoscope className="h-4 w-4" />
          Doctor / Operator
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === "operator" ? "Dr. Rahman Khan" : "Tanvir Hasan"}
              className="cs-input"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="cs-input"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Password (6+ chars, A-Z & a-z)
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Example123"
                className="cs-input pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Profile Image URL (optional)
            </label>
            <input
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://i.ibb.co/..."
              className="cs-input"
            />
          </div>
        </div>

        {role === "operator" && (
          <div className="space-y-4 rounded-2xl border border-teal-100 bg-teal-50/40 p-4 dark:border-teal-900/50 dark:bg-teal-950/20">
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              Specialist Credential Details (Admin reviews before public listing)
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Department</label>
                <select
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  className="cs-input"
                >
                  {["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Specialization</label>
                <input
                  type="text"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  placeholder="e.g. Clinical Cardiologist"
                  className="cs-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Clinic Affiliation</label>
                <input
                  type="text"
                  value={clinicAffiliation}
                  onChange={(e) => setClinicAffiliation(e.target.value)}
                  placeholder="CareSync Heart Institute"
                  className="cs-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">BMDC / License No.</label>
                <input
                  type="text"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  placeholder="BMDC-A-12345"
                  className="cs-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">City</label>
                <input
                  type="text"
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                  placeholder="Dhaka"
                  className="cs-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Base Fee (BDT)</label>
                <input
                  type="number"
                  min={0}
                  value={baseConsultationFee}
                  onChange={(e) => setBaseConsultationFee(e.target.value)}
                  className="cs-input"
                />
              </div>
            </div>
          </div>
        )}

        <button type="submit" disabled={submitting} className="cs-btn-primary w-full py-3">
          {submitting ? "Creating Account..." : `Register as ${role === "operator" ? "Specialist" : "Patient"}`}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-teal-700 hover:underline dark:text-teal-400">
          Sign in
        </Link>
      </p>
    </div>
  );
}
