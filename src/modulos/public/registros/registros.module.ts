import { Module } from '@nestjs/common';

import { RegistrosController } from './registros.controller';
import { RegistrosService } from './registros.service';

@Module({
  providers: [RegistrosService],
  controllers: [RegistrosController]
})
export class RegistrosModule {}
