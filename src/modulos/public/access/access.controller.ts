import { Body, Controller, Post, Req } from '@nestjs/common';
import { AccessService } from './access.service';
import { Acceso } from 'src/models/acceso/acceso';

@Controller('access')
export class AccessController {

    constructor(private readonly accesoService: AccessService){

    }
    
    @Post("/sigin")
    public inicioSecion(@Body()objAcceso: Acceso){
           return this.accesoService.sesion(objAcceso);
    }
}
