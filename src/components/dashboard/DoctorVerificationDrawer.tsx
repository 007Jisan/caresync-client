"use client";

import { BadgeCheck, Ban, CheckCircle2, ExternalLink, X, XCircle } from "lucide-react";
import type { Doctor } from "@/types/doctor";

export function DoctorVerificationDrawer({
  doctor,
  onClose,
  onVerify,
  onSuspendToggle,
}: {
  doctor: Doctor | null;
  onClose: () => void;
  onVerify: (
    doctorId: string,
    payload: { verificationStatus?: "approved" | "rejected" | "pending"; isVerified?: boolean }
  ) => void;
  onSuspendToggle: (doctorId: string, isSuspended: boolean) => void;
}) {
  if (!doctor) return null;

  const userObj = typeof doctor.userId === "object" && doctor.userId !== null ? doctor.userId : null;
  const isSuspended = Boolean(userObj?.isSuspended);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="flex items-start justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Inspect Specialist
            </h3>
            <p className="text-xs text-slate-500">{doctor.registrationNumber}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto py-5 text-sm">
          <div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">
              {doctor.doctorName}
            </h4>
            <p className="text-teal-700 dark:text-teal-400">
              {doctor.specialization} • {doctor.departmentName}
            </p>
            <p className="mt-1 text-xs text-slate-500">{userObj?.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60">
            <div>
              <p className="text-slate-400">Clinic</p>
              <p className="font-semibold">{doctor.clinicAffiliation}</p>
            </div>
            <div>
              <p className="text-slate-400">City</p>
              <p className="font-semibold">{doctor.locationCity}</p>
            </div>
            <div>
              <p className="text-slate-400">Status</p>
              <p className="font-semibold capitalize">{doctor.verificationStatus}</p>
            </div>
            <div>
              <p className="text-slate-400">Verification Badge</p>
              <p className="font-semibold">{doctor.isVerified ? "Active" : "Off"}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">Bio</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              {doctor.bio || "No bio submitted yet."}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">
              Submitted License Document
            </p>
            {doctor.licenseDocumentUrl ? (
              <a
                href={doctor.licenseDocumentUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                <ExternalLink className="h-4 w-4" />
                Open License Certificate
              </a>
            ) : (
              <p className="mt-1 text-xs text-slate-500">No document URL attached yet.</p>
            )}
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                onVerify(doctor._id, { verificationStatus: "approved", isVerified: true })
              }
              className="cs-btn-primary text-xs"
            >
              <CheckCircle2 className="h-4 w-4" />
              Approve
            </button>
            <button
              type="button"
              onClick={() =>
                onVerify(doctor._id, { verificationStatus: "rejected", isVerified: false })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <XCircle className="h-4 w-4" />
              Reject
            </button>
          </div>

          <button
            type="button"
            onClick={() => onVerify(doctor._id, { isVerified: !doctor.isVerified })}
            className="cs-btn-secondary w-full text-xs"
          >
            <BadgeCheck className="h-4 w-4 text-emerald-600" />
            {doctor.isVerified ? "Remove Verification Badge" : "Grant Verification Badge"}
          </button>

          <button
            type="button"
            onClick={() => onSuspendToggle(doctor._id, !isSuspended)}
            className="cs-btn-secondary w-full text-xs text-rose-600 dark:text-rose-400"
          >
            <Ban className="h-4 w-4" />
            {isSuspended ? "Reactivate Account" : "Suspend Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
