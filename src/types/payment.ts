export interface PaymentRecord {
  _id: string;
  appointmentId: string | { _id: string; bookingReference: string; doctorName: string; departmentName: string; date: string; startTime: string; endTime: string; mode: string; status: string };
  patientId: string | { _id: string; name: string; email: string };
  doctorId: string | { _id: string; doctorName: string; departmentName: string; clinicAffiliation: string };
  bookingReference: string;
  transactionId: string;
  stripeSessionId?: string;
  stripePaymentIntentId?: string;
  gateway: "sslcommerz" | "stripe";
  validationId?: string;
  amount: number;
  currency: string;
  status: "Unpaid" | "Paid" | "Failed" | "Cancelled";
  paidAt?: string;
  createdAt?: string;
}
