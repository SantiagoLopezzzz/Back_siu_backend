import { Module } from '@nestjs/common';
import { DetalleSitioService } from './detalle_sitio.service';
import { DetalleSitioController } from './detalle_sitio.controller';

@Module({
  providers: [DetalleSitioService],
  controllers: [DetalleSitioController]
})
export class DetalleSitioModule {}
