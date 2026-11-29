import { Module } from '@nestjs/common';
import { AppService } from './app.service.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [],
  controllers: [HealthController],
  providers: [AppService],
})
export class AppModule {}
