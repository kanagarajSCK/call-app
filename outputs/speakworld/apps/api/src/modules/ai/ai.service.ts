import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {
  generateTopics(input: { level: string; interests: string[] }) {
    return {
      level: input.level,
      topics: [
        "Describe a place you want to visit",
        "Talk about a project you are proud of",
        "Explain a technology you use every day"
      ]
    };
  }

  feedback(input: { callId: string; transcript?: string }) {
    return {
      callId: input.callId,
      scores: {
        fluency: 82,
        grammar: 76,
        vocabulary: 88,
        pronunciation: 74,
        confidence: 81
      },
      strengths: ["Clear introductions", "Good topic vocabulary"],
      nextSteps: ["Use more linking phrases", "Slow down on longer answers"]
    };
  }
}

