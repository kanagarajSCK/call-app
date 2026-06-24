import { Body, Controller, Post } from "@nestjs/common";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post("topics")
  topics(@Body() body: { level: string; interests: string[] }) {
    return this.aiService.generateTopics(body);
  }

  @Post("feedback")
  feedback(@Body() body: { callId: string; transcript?: string }) {
    return this.aiService.feedback(body);
  }
}

