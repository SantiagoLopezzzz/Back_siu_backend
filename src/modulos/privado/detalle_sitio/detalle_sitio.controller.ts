import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { DetalleSitioService } from './detalle_sitio.service';
import { DetalleSitio } from 'src/models/detalles_sitio/detalles_sitio';

@Controller('detalle-sitio')
export class DetalleSitioController {

    constructor(private readonly detalleSitioService : DetalleSitioService){

    }

    @Get("/todos")
    public obtenerRoles(): any {
        return this.detalleSitioService.consultar();
    }

    @Post("/agregar")
    public registrarDetalle(@Body() objDetalleSitio:DetalleSitio):any{
        return this.detalleSitioService.registrar(objDetalleSitio);
    }


    @Get("/uno/:codDetalleSitio")
    public consultarUnDetalle(@Param() parametro: any): any {
        const codigoDetalleSitio: number = Number(parametro.codDetalleSitio);
        if (!isNaN(codigoDetalleSitio)) {
            return this.detalleSitioService.consultarUno(codigoDetalleSitio);
        } else {
            return new HttpException("El codigo del detalle no es valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Put("/actualizar")
    public actualizarDetalleSitio(@Body() objActualizar: DetalleSitio): any{
        return this.detalleSitioService.actualizarDetalleSitio(objActualizar, objActualizar.codDetalleSitio);
    }

    @Put("/actualizar/:codDetalleSitio")
    public actializarDetalleSitioParametro(@Body() objActualizar: DetalleSitio, @Param() parametros: any): any{
        const codigo: number = Number(parametros.codDetalleSitio);
        if(!isNaN(codigo)){
            return this.detalleSitioService.actualizarDetalleSitio(objActualizar, codigo);

        }else{
            return new HttpException("codigo de detallesitio no valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Delete("/eliminar/:codDetalleSitio")//get y delete no llevan body si no parametros
    public elimiarDetalle(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codDetalleSitio);
        if(!isNaN(codigo)){
            return this.detalleSitioService.eliminar(codigo);

        }else{
            return new HttpException("Codigo de detalle no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}
