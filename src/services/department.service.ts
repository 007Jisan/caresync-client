import { apiRequest } from "./api";
import type { Department } from "@/types/department";

export const departmentService = {
  list(includeInactive = false) {
    return apiRequest<Department[]>(
      `/departments${includeInactive ? "?includeInactive=true" : ""}`
    );
  },
  create(payload: Partial<Department>) {
    return apiRequest<Department>("/departments", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  update(id: string, payload: Partial<Department>) {
    return apiRequest<Department>(`/departments/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  remove(id: string) {
    return apiRequest(`/departments/${id}`, { method: "DELETE" });
  },
};
