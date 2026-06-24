import { Injectable } from "@nestjs/common";

@Injectable()
export class SafetyService {
  report(input: { reporterId: string; reportedUserId: string; reason: string; details?: string }) {
    return {
      id: `report_${Date.now()}`,
      status: "OPEN",
      ...input
    };
  }

  block(input: { blockerId: string; blockedUserId: string }) {
    return {
      id: `block_${Date.now()}`,
      active: true,
      ...input
    };
  }
}

