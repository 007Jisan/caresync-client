export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "In-Progress"
  | "Completed"
  | "Cancelled";

export interface PrescriptionItem {
  medicine: string;
  dosage: string;
  duration: string;
  instructions?: string;
}

export interface Prescription {
  diagnosis: string;
  medicines: PrescriptionItem[];
  advice: string;
  followUpDate?: string;
  issuedAt?: string;
}

export interface Appointment {
  _id: string;
  bookingReference: string;
  patientId: string | { _id: string; name: string; email: string; phone?: string; avatarUrl?: string; medicalHistory?: string };
  doctorId: string | { _id: string; doctorName: string; departmentName: string; specialization: string; registrationNumber?: string; clinicAffiliation?: string; locationCity?: string; avatarUrl?: string };
  slotId: string;
  doctorName: string;
  clinicAffiliation: string;
  departmentName: string;
  date: string;
  startTime: string;
  endTime: string;
  mode: "In-Person" | "Online";
  feeAmount: number;
  symptoms: string;
  medicalHistorySnapshot?: string;
  attendanceStatus: "pending" | "present" | "absent";
  status: AppointmentStatus;
  paymentStatus: "Unpaid" | "Paid" | "Failed" | "Cancelled";
  meetingLink?: string;
  prescription?: Prescription;
  consultationNotes?: string;
  cancellationReason?: string;
  userRating?: number | null;
  createdAt?: string;
}
