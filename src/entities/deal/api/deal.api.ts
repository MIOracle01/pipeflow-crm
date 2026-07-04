import { delay } from "@/shared/api/delay";
import type { Deal } from "../model/types";
import { INITIAL_DEALS } from "../model/mock-deals";

export const dealApi = {
  async getDeals(): Promise<Deal[]> {
    return delay(INITIAL_DEALS, 500);
  },
};
