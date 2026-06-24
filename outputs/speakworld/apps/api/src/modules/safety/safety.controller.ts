import { Body, Controller, Post } from "@nestjs/common";
import { SafetyService } from "./safety.service";

@Controller("safety")
export class SafetyController {
  constructor(private readonly safetyService: SafetyService) {}

  @Post("reports")
  report(@Body() body: { reporterId: string; reportedUserId: string; reason: string; details?: string }) {
    return this.safetyService.report(body);
  }

  @Post("blocks")
  block(@Body() body: { blockerId: string; blockedUserId: string }) {
    return this.safetyService.block(body);
  }
}

