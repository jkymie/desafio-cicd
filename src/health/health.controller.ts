import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('health')
  health(): { status: string } {
    return { status: 'ok' };
  }

  @Get('version')
  version(): { sha: string } {
    return { sha: process.env.GIT_SHA ?? 'unknown' };
  }
}
