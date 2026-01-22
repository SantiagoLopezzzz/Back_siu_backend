import { Module } from '@nestjs/common';
import { SitioService } from './sitio.service';
import { SitioController } from './sitio.controller';

@Module({
  providers: [SitioService],
  controllers: [SitioController]
})
export class SitioModule {}
