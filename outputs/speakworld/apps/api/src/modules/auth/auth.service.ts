import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthService {
  syncUser(input: { clerkId: string; email: string; username?: string }) {
    return {
      id: input.clerkId,
      email: input.email,
      username: input.username,
      profileRequired: true
    };
  }
}

