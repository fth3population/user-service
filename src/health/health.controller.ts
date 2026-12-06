import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';
import { LiveResDto } from './dto/live.dto';
import { ReadyResDto } from './dto/ready.dto';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('live')
  live(): LiveResDto {
    return this.healthService.live();
  }

  @Get('ready')
  async ready(): Promise<ReadyResDto> {
    return this.healthService.ready();
  }
}
