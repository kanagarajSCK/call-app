import { Body, Controller, Post } from "@nestjs/common";
import { MatchingService } from "./matching.service";

@Controller("matching")
export class MatchingController {
  constructor(private readonly matchingService: MatchingService) {}

  @Post("search")
  search(@Body() body: { userId: string; gender?: "male" | "female" | "both"; topic?: string }) {
    return this.matchingService.search(body);
  }
}

