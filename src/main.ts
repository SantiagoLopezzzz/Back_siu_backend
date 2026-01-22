import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { log } from 'console';
import { json } from 'express';
import { urlencoded } from 'express';

async function bootstrap() {
  const port = Number(process.env.port_server)
  const app = await NestFactory.create(AppModule);
  app.use(json({limit: "50Mb"}));
  app.use(urlencoded({extended: true}));
  app.enableCors();
  await app.listen(port,()=>
  console.log('servidor funcionando puerto: '+port)
  );
}
bootstrap();
