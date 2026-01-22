import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { MunicipioService } from './municipio.service';
import { Municipios } from 'src/models/municipios/Municipios';

@Controller('/municipio')
export class MunicipioController {
    constructor(private readonly municipioService: MunicipioService) {

    }

    @Get("/todos")
    public obtenerMunicipios(): any {
        return this.municipioService.consultar();
    }


    @Post("/agregar")
    public registrarDetalle(@Body() objMunicipio:Municipios):any{
        return this.municipioService.registrar(objMunicipio);
    }


    @Get("/uno/:codMunicipio")
    public consultarUnDetalle(@Param() parametro: any): any {
        const codigoMunicipio: number = Number(parametro.codMunicipio);
        if (!isNaN(codigoMunicipio)) {
            return this.municipioService.consultarUno(codigoMunicipio);
        } else {
            return new HttpException("El codigo del Municipio no es valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Put("/actualizar")
    public actualizarDetalle(@Body() objActualizar: Municipios): any{
        return this.municipioService.actualizar(objActualizar, objActualizar.codMunicipio);
    }

    @Put("/actualizar/:codMunicipio")
    public actializarDetalleParametro(@Body() objActualizar: Municipios, @Param() parametros: any): any{
        const codigo: number = Number(parametros.codMunicipio);
        if(!isNaN(codigo)){
            return this.municipioService.actualizar(objActualizar , codigo);

        }else{
            return new HttpException("Codigo de detalle no valido", HttpStatus.NOT_ACCEPTABLE);
        }

    }

    @Delete("/delete/:codMunicipio")//get y delete no llevan body si no parametros
    public elimiarDetalle(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codMunicipio);
        if(!isNaN(codigo)){
            return this.municipioService.eliminar(codigo);

        }else{
            return new HttpException("Codigo de municipio no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}