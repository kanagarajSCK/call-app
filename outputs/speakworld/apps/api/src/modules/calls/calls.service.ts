import { Injectable } from "@nestjs/common";

@Injectable()
export class CallsService {
  create(input: { callerId: string; receiverId: string; topic: string }) {
    return {
      id: `call_${Date.now()}`,
      streamCallId: `speakworld-${input.callerId}-${input.receiverId}`,
      status: "ACTIVE",
      topic: input.topic,
      tokenRequired: true
    };
  }

  end(id: string, durationSeconds: number) {
    return {
      id,
      status: "COMPLETED",
      durationSeconds,
      xpAwarded: durationSeconds >= 600 ? 120 : 60
    };
  }
}

