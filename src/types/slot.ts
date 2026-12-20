export interface Slot {
  _id: string;
  doctorId: string;
  doctorUserId: string;
  doctorName: string;
  clinicAffiliation: string;
  date: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  mode: "In-Person" | "Online";
  status: "available" | "held" | "booked" | "cancelled";
  heldUntil?: string | null;
}
