export type UserRole = "user" | "operator" | "admin";

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: UserRole;
  authProvider?: "local" | "google";
  avatarUrl?: string;
  phone?: string;
  bio?: string;
  medicalHistory?: string;
  isSuspended?: boolean;
  doctorProfileId?: string;
  verificationStatus?: "pending" | "approved" | "rejected";
  isVerified?: boolean;
  doctorProfile?: {
    _id: string;
    doctorName: string;
    clinicAffiliation: string;
    departmentName: string;
    specialization: string;
    verificationStatus: "pending" | "approved" | "rejected";
    isVerified: boolean;
    rejectionReason?: string;
  };
  createdAt?: string;
}
