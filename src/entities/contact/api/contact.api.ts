import { delay } from "@/shared/api/delay";
import { INITIAL_DEALS } from "@/entities/deal/model/mock-deals";
import type { Contact } from "../model/types";

function buildContacts(): Contact[] {
  const byEmail = new Map<string, Contact>();

  for (const deal of INITIAL_DEALS) {
    const existing = byEmail.get(deal.contactEmail);
    if (existing) {
      existing.openDeals += deal.stage === "won" || deal.stage === "lost" ? 0 : 1;
      existing.totalValue += deal.value;
      if (new Date(deal.createdAt) > new Date(existing.lastContactedAt)) {
        existing.lastContactedAt = deal.createdAt;
      }
      continue;
    }

    byEmail.set(deal.contactEmail, {
      id: deal.contactEmail,
      name: deal.contactName,
      email: deal.contactEmail,
      company: deal.company,
      role: "Primary contact",
      openDeals: deal.stage === "won" || deal.stage === "lost" ? 0 : 1,
      totalValue: deal.value,
      lastContactedAt: deal.createdAt,
    });
  }

  return Array.from(byEmail.values()).sort(
    (a, b) => new Date(b.lastContactedAt).getTime() - new Date(a.lastContactedAt).getTime()
  );
}

export const contactApi = {
  async getContacts(): Promise<Contact[]> {
    return delay(buildContacts(), 450);
  },
};
