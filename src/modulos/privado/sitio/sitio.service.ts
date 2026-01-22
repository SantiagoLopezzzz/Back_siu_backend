import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Sitio } from 'src/models/sitios/sitios';

import { DataSource, Repository } from 'typeorm';

@Injectable()
export class SitioService {
    private sitioRepository : Repository<Sitio>;

    constructor(private poolConexion: DataSource){
        this.sitioRepository= poolConexion.getRepository(Sitio);
    }
    public async consultar(): Promise<any>{
        try {
            return this.sitioRepository.find(); //status code 200 traer informacion
            
        } catch (miError) {
            throw new HttpException('Fallo al consultar el artista', HttpStatus.BAD_REQUEST);
            
        }
    }

    public async verificarSitio(nombre:string):Promise<boolean>{
        try{
        const existe = await this.sitioRepository.findBy({nombreSitio: nombre});
        return existe.length > 0;
        }catch(miError) {
            throw new HttpException('no hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objSitio: Sitio):Promise<any> { 
        try {
            if (await this.verificarSitio(objSitio.nombreSitio)) {
                return new HttpException('El sitio ya existe', HttpStatus.BAD_REQUEST);
                
            } else {
                return await this.sitioRepository.save(objSitio);
                
            }
            
        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
            
        }


    }

    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.sitioRepository.findOneBy({codSitio : codigo});
        } catch (miError) {
            throw new HttpException('fallo al consultar error', HttpStatus.BAD_REQUEST);
            
        }
    }

    public async actualizar (objSitio:Sitio, codigo: number):Promise<any>{
        try {
            if(await this.verificarSitio(objSitio.nombreSitio)){
                return new HttpException("El sitio ya existe", HttpStatus.BAD_REQUEST)

            }else{
                const objActualizado= this.sitioRepository.update({codSitio: codigo}, objSitio);
                return new HttpException({mensaje: "sitio actualizado ", objeto: objActualizado }, HttpStatus.OK);
                
            }
            
        } catch (MiError) {
            throw new HttpException("fallo al actualizar sitio", HttpStatus.BAD_REQUEST)
            
        }

    }
    //eliminar
    public async eliminar(codigo: number): Promise<any>{
        try {
            return this.sitioRepository.delete({codSitio: codigo});
            
        } catch (MiError) {
            throw new HttpException("Fallo al eliminar el sitio", HttpStatus.BAD_REQUEST);
            
        }
    }
}