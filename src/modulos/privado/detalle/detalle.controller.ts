import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { DetalleService } from './detalle.service';
import { Detalle } from 'src/models/detalles/detalles';


@Controller('detalle')
export class DetalleController {

    constructor(private readonly detalleService: DetalleService) { 

    }

    @Get("/todos")
    public obtenerDepartamentos(): any{
        return this.detalleService.consultar();
    }


    @Post("/agregar")
    public registrarDetalle(@Body() objDetalle:Detalle):any{
        return this.detalleService.registrar(objDetalle);
    }


    @Get("/uno/:codDetalle")
    public consultarUnDetalle(@Param() parametro: any): any {
        const codigoDetalle: number = Number(parametro.codDetalle);
        if (!isNaN(codigoDetalle)) {
            return this.detalleService.consultarUno(codigoDetalle);
        } else {
            return new HttpException("el codigo del detalle no es valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Put("/actualizar")
    public actualizarDetalle(@Body() objActualizar: Detalle): any{
        return this.detalleService.actualizar(objActualizar, objActualizar.codDetalle);
    }

    @Put("/actualizar/:codDetalle")
    public actializarDetalleParametro(@Body() objActualizar: Detalle, @Param() parametros: any): any{
        const codigo: number = Number(parametros.codDetalle);
        if(!isNaN(codigo)){
            return this.detalleService.actualizar(objActualizar , codigo);

        }else{
            return new HttpException("codigo de detalle no valido", HttpStatus.NOT_ACCEPTABLE);
        }

    }

    @Delete("/eliminar/:codDetalle")//get y delete no llevan body si no parametros
    public elimiarDetalle(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codDetalle);
        if(!isNaN(codigo)){
            return this.detalleService.eliminar( codigo);

        }else{
            return new HttpException("codigo de detalle no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}