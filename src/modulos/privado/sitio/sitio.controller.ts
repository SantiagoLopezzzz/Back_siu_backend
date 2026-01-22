import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { SitioService } from './sitio.service';
import { Sitio } from 'src/models/sitios/sitios';


@Controller('sitio')
export class SitioController {
    constructor(private readonly sitioService: SitioService) { }

    @Get("/todos")                 
    public obtenerSitio(): any {
        return this.sitioService.consultar();
    }

    @Post("/agregar")
    public registrarSitio(@Body() objSitio:Sitio):any{
        return this.sitioService.registrar(objSitio);
    }

    @Get("/uno/:codSitio")
    public consultarUnSitio(@Param() parametro: any): any {
        const codigoSitio: number = Number(parametro.codSitio);
        if (!isNaN(codigoSitio)) {
            return this.sitioService.consultarUno(codigoSitio);
        } else {
            return new HttpException("el codigo del sitio no es valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Put("/actualizar")
    public actualizarSitio(@Body() objActualizar: Sitio): any{
        return this.sitioService.actualizar(objActualizar, objActualizar.codSitio);
    }
    
    
    @Put("/actualizar/:codSitio")
    public actializarSitioParametro(@Body() objActualizar: Sitio, @Param() parametros: any): any{
        const codigo: number = Number(parametros.codSitio);
        if(!isNaN(codigo)){
            return this.sitioService.actualizar(objActualizar , codigo);

        }else{
            return new HttpException("codigo de sitio no valido", HttpStatus.NOT_ACCEPTABLE);
        }

    }
    
    
    @Delete("/eliminar/:codSitio")//get y delete no llevan body si no parametros
    public elimiarSitio(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codSitio);
        if(!isNaN(codigo)){
            return this.sitioService.eliminar( codigo);

        }else{
            return new HttpException("codigo de sitio no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}