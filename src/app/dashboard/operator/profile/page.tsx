"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, Save } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AvatarUploader } from "@/components/dashboard/AvatarUploader";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { doctorService } from "@/services/doctor.service";
import type { Doctor } from "@/types/doctor";

function OperatorProfileInner() {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [doctorName, setDoctorName] = useState("");
  const [departmentName, setDepartmentName] = useState("General Medicine");
  const [specialization, setSpecialization] = useState("");
  const [clinicAffiliation, setClinicAffiliation] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [experienceYears, setExperienceYears] = useState("0");
  const [locationCity, setLocationCity] = useState("");
  const [chamberAddress, setChamberAddress] = useState("");
  const [baseConsultationFee, setBaseConsultationFee] = useState("1000");
  const [licenseDocumentUrl, setLicenseDocumentUrl] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    doctorService
      .getMyProfile()
      .then((res) => {
        const d = res.data;
        setDoctor(d);
        setDoctorName(d.doctorName || "");
        setDepartmentName(d.departmentName || "General Medicine");
        setSpecialization(d.specialization || "");
        setClinicAffiliation(d.clinicAffiliation || "");
        setRegistrationNumber(d.registrationNumber || "");
        setExperienceYears(String(d.experienceYears || 0));
        setLocationCity(d.locationCity || "");
        setChamberAddress(d.chamberAddress || "");
        setBaseConsultationFee(String(d.baseConsultationFee || 1000));
        setLicenseDocumentUrl(d.licenseDocumentUrl || "");
        setAvatarUrl(d.avatarUrl || "");
        setBio(d.bio || "");
      })
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load profile."))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await doctorService.updateMyProfile({
        doctorName,
        departmentName,
        specialization,
        clinicAffiliation,
        registrationNumber,
        experienceYears: Number(experienceYears) || 0,
        locationCity,
        chamberAddress,
        baseConsultationFee: Number(baseConsultationFee) || 0,
        licenseDocumentUrl,
        avatarUrl,
        bio,
      });
      setDoctor(res.data);
      toast.success("Specialist profile updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading specialist profile..." />;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Specialist Profile & Credentials
          </h1>
          <p className="text-sm text-slate-500">
            Submit accurate license credentials for CareSync Admin verification.
          </p>
        </div>
        {doctor?.isVerified ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <BadgeCheck className="h-4 w-4" />
            Verified Specialist
          </span>
        ) : (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            Status: {doctor?.verificationStatus?.toUpperCase() || "PENDING"}
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="cs-card space-y-5 p-6">
        <AvatarUploader name={doctorName} avatarUrl={avatarUrl} onUploaded={setAvatarUrl} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold">Full Name</label>
            <input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} className="cs-input" required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Department</label>
            <select value={departmentName} onChange={(e) => setDepartmentName(e.target.value)} className="cs-input">
              {["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Specialization</label>
            <input value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="cs-input" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Clinic Affiliation</label>
            <input value={clinicAffiliation} onChange={(e) => setClinicAffiliation(e.target.value)} className="cs-input" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">BMDC Registration No.</label>
            <input value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className="cs-input" required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Experience (Years)</label>
            <input type="number" min={0} value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} className="cs-input" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">City</label>
            <input value={locationCity} onChange={(e) => setLocationCity(e.target.value)} className="cs-input" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Base Consultation Fee (BDT)</label>
            <input type="number" min={0} value={baseConsultationFee} onChange={(e) => setBaseConsultationFee(e.target.value)} className="cs-input" />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold">Chamber Address</label>
          <input value={chamberAddress} onChange={(e) => setChamberAddress(e.target.value)} className="cs-input" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold">Medical License Document URL (for Admin review)</label>
          <input type="url" value={licenseDocumentUrl} onChange={(e) => setLicenseDocumentUrl(e.target.value)} placeholder="https://..." className="cs-input" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold">Professional Bio</label>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="cs-input" />
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="cs-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Specialist Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function OperatorProfilePage() {
  return (
    <ProtectedRoute allowedRoles={["operator"]}>
      <OperatorProfileInner />
    </ProtectedRoute>
  );
}
