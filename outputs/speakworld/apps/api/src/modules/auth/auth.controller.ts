import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("sync")
  syncUser(@Body() body: { clerkId: string; email: string; username?: string }) {
    return this.authService.syncUser(body);
  }
}

