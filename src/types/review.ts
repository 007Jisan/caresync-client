export interface Review {
  _id: string;
  appointmentId: string;
  doctorId: string | { _id: string; doctorName: string; departmentName: string; specialization: string };
  patientId: string;
  patientName: string;
  rating: number;
  comment: string;
  isFeaturedTestimonial?: boolean;
  createdAt?: string;
}
