import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { ImagenesService } from './imagenes.service';
import { Imagen } from 'src/models/imagen/imagen';
import {v4 as uuidv4} from 'uuid';
@Controller('imagenes')
export class ImagenesController {

    constructor(private readonly imagenesService: ImagenesService) {

    }


    @Get("/todos/:codSitio")
    public obtenerImagenes(@Param() parametros: any){
        const codigo = Number(parametros.codSitio);
        if (!isNaN(codigo)) {
            return this.imagenesService.consultar(codigo);
        } else {
            return new HttpException("La imagen no es valida", HttpStatus.NOT_ACCEPTABLE);
        }
        
    }


    @Post("/agregar")
    public registrarimagen(@Body() objImagen:Imagen):any{
        let tipoImagen = objImagen.formatoImagen.split("/")[1];
        let nombrePrivado = objImagen.codSitio+"_IMG"+uuidv4()+ '.' +tipoImagen;
        objImagen.nombrePrivadoImagen = nombrePrivado;
        return this.imagenesService.registrar(objImagen);
    }





    @Put("/actualizar/:codSitio/:codImagen")
    public actializarDetalleFavorito(@Param() parametros: any): any{
        const codigoSitio: number = Number(parametros.codSitio);
        const codigoImagen: number = Number(parametros.codImagen);
        if(!isNaN(codigoSitio)&& !isNaN(codigoImagen)){
            return this.imagenesService.favorita(codigoSitio , codigoImagen);

        }else{
            return new HttpException("Codigo no valido", HttpStatus.NOT_ACCEPTABLE);
        }

    }

    @Delete("/eliminar/:codImagen")//get y delete no llevan body si no parametros
    public elimiarDetalle(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codImagen);
        if(!isNaN(codigo)){
            return this.imagenesService.eliminar(codigo);

        }else{
            return new HttpException("Codigo de la imagen no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}
