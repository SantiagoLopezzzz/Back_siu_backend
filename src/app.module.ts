import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ConnexionModule } from './config/connexion/connexion.module';
import { PublicModule } from './modulos/public/public.module';
import { PrivadoModule } from './modulos/privado/privado.module';
import { AccessController } from './modulos/public/access/access.controller';
import { RegistrosController } from './modulos/public/registros/registros.controller';
import { AccessService } from './modulos/public/access/access.service';
import { RegistrosService } from './modulos/public/registros/registros.service';
import { Seguridad } from './middleware/seguridad/seguridad';


@Module({
  imports: [ConfigModule.forRoot({isGlobal:true, envFilePath: ".env" }), ConnexionModule, PublicModule, PrivadoModule],
  controllers: [AppController, AccessController, RegistrosController],
  providers: [AppService, AccessService, RegistrosService],
})
export class AppModule implements NestModule{
  public configure(consumer: MiddlewareConsumer) {
    consumer.apply(Seguridad).forRoutes({path:'/privado/*', method:RequestMethod.ALL});
  }

}
