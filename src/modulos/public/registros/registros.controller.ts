import { Body, Controller, Post } from '@nestjs/common';
import { RegistrosService } from './registros.service';
import { Acceso } from 'src/models/acceso/acceso';
import { Usuario } from 'src/models/usuarios/usuario';

@Controller('register')
export class RegistrosController {


    constructor(private readonly registrarServicio:RegistrosService){

    }

    @Post('user')
    public registrarUsuario(@Body() datosRegistro: any): any{
        const objAcceso: Acceso = datosRegistro;
        const objUsuario: Usuario = datosRegistro;

        return this.registrarServicio.nuevoUsuario(objAcceso, objUsuario);
    }
}
