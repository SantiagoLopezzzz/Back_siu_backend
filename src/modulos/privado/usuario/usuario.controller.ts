import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { Usuario } from 'src/models/usuarios/usuario';

@Controller('usuario')
export class UsuarioController {
        constructor(private readonly usuarioService: UsuarioService) { }
    
        @Get("/todos")                 
        public obtenerSitio(): any {
            return this.usuarioService.consultar();
        }

        @Post("/agregar")
    public registrarSitio(@Body() objUsuario:Usuario):any{
        return this.usuarioService.registrar(objUsuario);
    }

    @Get("/uno/:codUsuario")
    public consultarUnSitio(@Param() parametro: any): any {
        const codigousuario: number = Number(parametro.codUsuario);
        if (!isNaN(codigousuario)) {
            return this.usuarioService.consultarUno(codigousuario);
        } else {
            return new HttpException("el usuario del sitio no es valido", HttpStatus.NOT_ACCEPTABLE);
        }
    }

    @Put("/actualizar")
    public actualizarSitio(@Body() objActualizar: Usuario): any{
        return this.usuarioService.actualizar(objActualizar, objActualizar.codUsuario);
    }
    
    
    @Put("/actualizar/:codUsuario")
    public actializarSitioParametro(@Body() objActualizar: Usuario, @Param() parametros: any): any{
        const codigo: number = Number(parametros.codUsuario);
        if(!isNaN(codigo)){
            return this.usuarioService.actualizar(objActualizar , codigo);

        }else{
            return new HttpException("codigo de sitio no valido", HttpStatus.NOT_ACCEPTABLE);
        }

    }
    
    
    @Delete("/eliminar/:codUsuario")//get y delete no llevan body si no parametros
    public elimiarSitio(@Param()  parametros:any): any{
        const codigo: number = Number(parametros.codUsuario);
        if(!isNaN(codigo)){
            return this.usuarioService.eliminar( codigo);

        }else{
            return new HttpException("codigo de sitio no valido", HttpStatus.NOT_ACCEPTABLE);
        }    
    }
}
