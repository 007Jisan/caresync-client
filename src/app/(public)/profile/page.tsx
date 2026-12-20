"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AvatarUploader } from "@/components/dashboard/AvatarUploader";
import { useAuth } from "@/hooks/useAuth";
import { userService } from "@/services/user.service";

function ProfileFormInner() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [medicalHistory, setMedicalHistory] = useState(user?.medicalHistory || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setPhone(user.phone || "");
    setBio(user.bio || "");
    setMedicalHistory(user.medicalHistory || "");
    setAvatarUrl(user.avatarUrl || "");
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await userService.updateProfile({
        name,
        phone,
        bio,
        medicalHistory,
        avatarUrl,
      });
      setUser({
        ...user!,
        ...res.data,
        id: res.data._id || res.data.id || user!.id,
      });
      toast.success("Profile settings updated successfully.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          My Profile Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Update your personal details, phone number, bio, and avatar image.
        </p>
      </div>

      <form onSubmit={handleSave} className="cs-card space-y-6 p-6">
        <AvatarUploader
          name={name || user?.name || "User"}
          avatarUrl={avatarUrl}
          onUploaded={setAvatarUrl}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="cs-input"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880-17XX-XXXXXX"
              className="cs-input"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Bio
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Share a brief summary about yourself..."
            className="cs-input"
          />
        </div>

        {user?.role === "user" && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Medical History / Known Allergies (shared with booked doctors)
            </label>
            <textarea
              rows={3}
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="e.g., Seasonal asthma, penicillin allergy, regular medications..."
              className="cs-input"
            />
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Avatar Image URL (auto-filled after upload)
          </label>
          <input
            type="url"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://i.ibb.co/..."
            className="cs-input"
          />
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="cs-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileFormInner />
    </ProtectedRoute>
  );
}
