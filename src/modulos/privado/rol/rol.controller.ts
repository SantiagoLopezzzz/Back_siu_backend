import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { RolService } from './rol.service';

import { Rol } from 'src/models/rol/rol';

@Controller('rol')
export class RolController {

    constructor(private readonly rolService: RolService){

    }

    @Get("/todos")
    public obtenerRoles(): any {
        return this.rolService.consultar();
    } 

    @Post("/agregar")
    public registrarRol(@Body() objRol: Rol):any{
        return this.rolService.registrar(objRol);
    }

    @Get("/uno/:codRol")
    public consultarUno(@Param() parametro: any): any {
        const codigoRol: number = Number(parametro.codRol);
        if (!isNaN(codigoRol)) {
            return this.rolService.consultarUno(codigoRol);
        } else {

            return new HttpException("el codigo rol no es valido ", HttpStatus.NOT_ACCEPTABLE)
        }
    }

    @Put("/actualizar")
    public actualizar(@Body() objActualizar: Rol): any{
        return this.rolService.actualizar(objActualizar, objActualizar.codRol);
    }
    
    @Put("/actualizar/:codRol")
    public actualizarParametro(@Body() objActualizar: Rol, @Param() parametros:any): any{
        const codigo: number = Number(parametros.codRol);
        if (!isNaN(codigo)) {
            return this.rolService.actualizar(objActualizar, codigo);
        } else {
            return new HttpException("el codigo rol no es valido ", HttpStatus.NOT_ACCEPTABLE)
        }
    }
    
    @Delete("eliminar/:codRol")
    public eliminar_rol(@Param() parametro: Rol): any {
        const codigo: number = Number(parametro.codRol);
        return this.rolService.eliminar(codigo);

    }
}
