import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Detalle } from 'src/models/detalles/detalles';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class DetalleService {
    private detalleRepository : Repository<Detalle>;

    constructor(private poolConexion: DataSource){
        this.detalleRepository= poolConexion.getRepository(Detalle);
    }
    
    public async consultar(): Promise<any> {
        try {
            return this.detalleRepository.find();
        } catch (MiError) {

            throw new HttpException('Fallo al consultar el rol', HttpStatus.BAD_REQUEST);
        }
    }

    
    public async verificarDetalle(nombre:string):Promise<boolean>{
        try{
        const existe = await this.detalleRepository.findBy({nombreDetalle: nombre});
        return existe.length > 0;
        }catch(miError) {
            throw new HttpException('no hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objDetalle: Detalle):Promise<any> { 
        try {
            if (await this.verificarDetalle(objDetalle.nombreDetalle)) {
                return new HttpException('El detalle ya existe', HttpStatus.BAD_REQUEST);
                
            } else {
                return await this.detalleRepository.save(objDetalle);
                
            }
            
        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
            
        }


    }

    
    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.detalleRepository.findOneBy({codDetalle : codigo});
        } catch (miError) {
            throw new HttpException('fallo al consultar error', HttpStatus.BAD_REQUEST);
            
        }
    }

    
    public async actualizar (objDetalle:Detalle, codigo: number):Promise<any>{
        try {
            if(await this.verificarDetalle(objDetalle.nombreDetalle)){
                return new HttpException("El detalle ya existe", HttpStatus.BAD_REQUEST)

            }else{
                return await this.detalleRepository.update({codDetalle: codigo}, objDetalle);
                
            }
            
        } catch (MiError) {
            throw new HttpException("fallo al actualizar detalle", HttpStatus.BAD_REQUEST)
            
        }

    }

    
    public async eliminar(codigo: number): Promise<any>{
        try {
            return this.detalleRepository.delete({codDetalle: codigo});
            
        } catch (MiError) {
            throw new HttpException("Fallo al eliminar el detalle", HttpStatus.BAD_REQUEST);
            
        }
    }
}
