import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { LembretesModule } from './lembretes/lembretes.module';

@Module({
  imports: [LembretesModule],
  controllers: [HealthController],
})
export class AppModule {}
