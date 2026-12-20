export interface Doctor {
  _id: string;
  userId: string | { _id: string; name: string; email: string; isSuspended: boolean; phone?: string; avatarUrl?: string };
  departmentId?: string;
  doctorName: string;
  departmentName: string;
  specialization: string;
  clinicAffiliation: string;
  conditionsTreated: string[];
  registrationNumber: string;
  qualifications: string[];
  experienceYears: number;
  locationCity: string;
  chamberAddress: string;
  baseConsultationFee: number;
  modes: Array<"In-Person" | "Online">;
  licenseDocumentUrl?: string;
  avatarUrl: string;
  bio: string;
  verificationStatus: "pending" | "approved" | "rejected";
  isVerified: boolean;
  rejectionReason?: string;
  averageRating: number;
  totalReviews: number;
  createdAt?: string;
}
