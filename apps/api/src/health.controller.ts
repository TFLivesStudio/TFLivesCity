import { Controller, Get, Header } from '@nestjs/common';

@Controller('api')
export class HealthController {
  @Get('health')
  @Header('Cache-Control', 'no-store')
  health() {
    return { status: 'ok', service: 'tflcity-api' } as const;
  }
}
