import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AiModule } from "./modules/ai/ai.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CallsModule } from "./modules/calls/calls.module";
import { MatchingModule } from "./modules/matching/matching.module";
import { SafetyModule } from "./modules/safety/safety.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    MatchingModule,
    CallsModule,
    AiModule,
    SafetyModule
  ]
})
export class AppModule {}

