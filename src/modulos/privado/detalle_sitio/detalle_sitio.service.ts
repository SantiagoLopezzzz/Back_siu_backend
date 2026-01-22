import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DetalleSitio } from 'src/models/detalles_sitio/detalles_sitio';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class DetalleSitioService {
    private detallaeSitioRepository: Repository<DetalleSitio>;
    
    constructor(private poolConexion: DataSource){
        this.detallaeSitioRepository = poolConexion.getRepository(DetalleSitio);
    }

    public async consultar(): Promise<any> {
        try {
            return this.detallaeSitioRepository.find({
                relations: ["codDetalleD","codSitioM"]
            });
        } catch (MiError) {

            throw new HttpException('Fallo al consultar el el detalle del sitio', HttpStatus.BAD_REQUEST);
        }
    }

    public async verificarDetalle(nombre:string):Promise<boolean>{
        try{
        const existe = await this.detallaeSitioRepository.findBy({valornDetalleSitio: nombre});
        return existe.length > 0;
        }catch(miError) {
            throw new HttpException('No hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objDetalleSitio: DetalleSitio):Promise<any> { 
        try {
            return await this.detallaeSitioRepository.save(objDetalleSitio);
        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);

        }



    }

    
    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.detallaeSitioRepository.findOneBy({codDetalleSitio : codigo});
        } catch (miError) {
            throw new HttpException('Fallo al consultar error', HttpStatus.BAD_REQUEST);
            
        }
    }

    
    public async actualizarDetalleSitio (objDetalleSitio:DetalleSitio, codigo: number):Promise<any>{
        try {
            return await this.detallaeSitioRepository.update({ codDetalleSitio: codigo }, objDetalleSitio);

        }
        catch (MiError) {
            throw new HttpException("fallo al actualizar sitio", HttpStatus.BAD_REQUEST)

        }

    }

    
    public async eliminar(codigo: number): Promise<any>{
        try {
            return this.detallaeSitioRepository.delete({codDetalleSitio: codigo});
            
        } catch (MiError) {
            throw new HttpException("Fallo al eliminar el detalle", HttpStatus.BAD_REQUEST);
            
        }
    }
}
