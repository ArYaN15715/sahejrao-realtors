import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  getLeads: async () => [
    {
      id: BigInt(1),
      name: "Rajesh Mehta",
      phone: "+91 98765 43210",
      requirement: "Grade A office space in BKC, 5000 sq ft",
      timestamp: BigInt(Date.now()),
    },
    {
      id: BigInt(2),
      name: "Priya Sharma",
      phone: "+91 91234 56789",
      requirement: "Retail showroom in Andheri West, ground floor",
      timestamp: BigInt(Date.now() - 86400000),
    },
  ],
  submitLead: async (_name: string, _phone: string, _requirement: string) => ({
    __kind__: "ok" as const,
    ok: BigInt(3),
  }),
};
