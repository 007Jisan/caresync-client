"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FileDown } from "lucide-react";
import { appointmentService } from "@/services/appointment.service";

export function InvoiceDownloadButton({
  appointmentId,
  bookingReference,
  label = "PDF Invoice",
}: {
  appointmentId: string;
  bookingReference: string;
  label?: string;
}) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await appointmentService.downloadInvoice(appointmentId, bookingReference);
      toast.success("Consultation invoice downloaded.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not download invoice.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={downloading}
      onClick={handleDownload}
      className="cs-btn-secondary px-3 py-1.5 text-xs"
    >
      <FileDown className="h-3.5 w-3.5" />
      {downloading ? "Preparing..." : label}
    </button>
  );
}
