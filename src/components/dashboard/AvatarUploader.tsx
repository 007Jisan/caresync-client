"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Camera, Loader2 } from "lucide-react";
import { userService } from "@/services/user.service";
import { getInitials } from "@/lib/utils";

export function AvatarUploader({
  name,
  avatarUrl,
  onUploaded,
}: {
  name: string;
  avatarUrl: string;
  onUploaded: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    setUploading(true);
    try {
      const res = await userService.uploadAvatar(file);
      onUploaded(res.data.url);
      toast.success("Avatar uploaded via ImgBB! Click Save Changes to update your profile.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload avatar.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="flex items-center gap-4">
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={name}
          className="h-20 w-20 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
        />
      ) : (
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-700 text-2xl font-bold text-white">
          {getInitials(name)}
        </div>
      )}
      <div>
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="cs-btn-secondary text-xs"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Camera className="h-4 w-4" />
              Upload New Photo (ImgBB)
            </>
          )}
        </button>
        <p className="mt-1.5 text-[11px] text-slate-500">JPG, PNG, or WebP up to 5 MB.</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
