import { Injectable } from "@nestjs/common";

const sampleCandidate = {
  id: "candidate_sarah",
  name: "Sarah",
  country: "United States",
  englishLevel: "ADVANCED",
  interests: ["Travel", "Culture", "Career"],
  connectionScore: 96
};

@Injectable()
export class MatchingService {
  search(input: { userId: string; gender?: string; topic?: string }) {
    return {
      requestId: `match_${Date.now()}`,
      status: "MATCHED",
      topic: input.topic ?? "Travel and Culture",
      candidate: sampleCandidate,
      scoreBreakdown: {
        sameLevel: 30,
        sharedInterests: 20,
        goals: 18,
        onlineNow: 15,
        connectionQuality: 13
      }
    };
  }
}

