import { Body, Controller, Param, Patch, Post } from "@nestjs/common";
import { CallsService } from "./calls.service";

@Controller("calls")
export class CallsController {
  constructor(private readonly callsService: CallsService) {}

  @Post()
  create(@Body() body: { callerId: string; receiverId: string; topic: string }) {
    return this.callsService.create(body);
  }

  @Patch(":id/end")
  end(@Param("id") id: string, @Body() body: { durationSeconds: number }) {
    return this.callsService.end(id, body.durationSeconds);
  }
}

