import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { DepartamentoService } from './departamento.service';
import { Departamento } from 'src/models/departamento/departamentos';

@Controller('/departamento')
export class DepartamentoController {

    constructor(private readonly departamentoService : DepartamentoService){

    }

    @Get("/todos")
    public obtenerDepartamentos(): any{
        return this.departamentoService.consultar();
    }

    @Post("/agregar")
    public registrarRol(@Body() objDepart: Departamento):any{
        return this.departamentoService.registrar(objDepart);
    }

    @Get("/uno/:codDepartamento")
    public consultarUno(@Param() parametro: any): any {
        const codigoDepart: number = Number(parametro.codDepartamento);
        if (!isNaN(codigoDepart)) {
            return this.departamentoService.consultarUno(codigoDepart);
        } else {

            return new HttpException("el departamento rol no es valido ", HttpStatus.NOT_ACCEPTABLE)
        }
    }

    @Put("/actualizar")
    public actualizar(@Body() objActualizar: Departamento): any{
        return this.departamentoService.actualizar(objActualizar, objActualizar.codDepartamento);
    }
    
    @Put("/actualizar/:codDepartamento")
    public actualizarParametro(@Body() objActualizar: Departamento, @Param() parametros:any): any{
        const codigo: number = Number(parametros.codDepartamento);
        if (!isNaN(codigo)) {
            return this.departamentoService.actualizar(objActualizar, codigo);
        } else {
            return new HttpException("el departamento no es valido ", HttpStatus.NOT_ACCEPTABLE)
        }
    }
    
    @Delete("eliminar/:codDepartamento")
    public eliminar_depart(@Param() parametro: Departamento): any {
        const codigo: number = Number(parametro.codDepartamento);
        return this.departamentoService.eliminar(codigo);

    }
}
