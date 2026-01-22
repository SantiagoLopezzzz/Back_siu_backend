import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Imagen } from 'src/models/imagen/imagen';
import { DataSource, Repository } from 'typeorm';
import  rutasImagen from '../../../utilities/dominios/var_imagenes';
import AdministrarImagen from 'src/utilities/funciones/administrarImagenes';
import imagenVerificar from './imagenVerficicar';
import { SQL_IMAGEN } from './imagen_sql';


@Injectable()
export class ImagenesService {

    private ImagenesRepositorio: Repository<Imagen>;

    constructor(private poolConexion: DataSource) {
        this.ImagenesRepositorio = poolConexion.getRepository(Imagen);
    }

    public async consultar(codSitio: number): Promise<any> {
        try {
            const arrImagenes = await this.ImagenesRepositorio.findBy({ codSitio : codSitio });


            return imagenVerificar.consultarBase64(arrImagenes);
        } catch (MiError) {
            console.log(MiError)
            throw MiError
        }
    }


    public async verificarDetalle(nombre:string):Promise<boolean>{
        try{
        const existe = await this.ImagenesRepositorio.findBy({nombrePrivadoImagen: nombre});
        return existe.length > 0;
        }catch(miError) {
            throw new HttpException('no hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objImagen: Imagen):Promise<any> { 
        try {
            let rutaUbicacionImagen = rutasImagen.rutaFotosSitio;
            AdministrarImagen.agregarImagen(objImagen.nombrePrivadoImagen, objImagen.base64Imagen,rutaUbicacionImagen)

           return await this.ImagenesRepositorio.save(objImagen);
            
        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
            
        }



    }

    
    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.ImagenesRepositorio.findOneBy({codImagen : codigo});
        } catch (miError) {
            throw new HttpException('Fallo al consultar la imagen ', HttpStatus.BAD_REQUEST);
            
        }
    }




    public async favorita(codSitio: number, codImagen: number): Promise<any> {
        try {
            await this.ImagenesRepositorio.update({ codSitio: codSitio, codImagen: codImagen }, { favoritoImagen: 2 });
            return await this.ImagenesRepositorio.update({ codSitio: codSitio, codImagen: codImagen }, { favoritoImagen: 1 });
        } catch (miError) {
            throw new HttpException("Fallo al actualizar la imagen favorita", HttpStatus.BAD_REQUEST);
        }

    }
    
    public async eliminar(codImagen: number): Promise<any>{
        try {
            let rutaUbicacionImagen = rutasImagen.rutaFotosSistema;
            let imagenEliminar = await this.ImagenesRepositorio.findOne({ where: { codImagen: codImagen}});

            await this.ImagenesRepositorio.delete({codImagen: codImagen});
            
            AdministrarImagen.removerImage(imagenEliminar.nombrePrivadoImagen, rutaUbicacionImagen);
            if (imagenEliminar.favoritoImagen == 1) {
                await this.ImagenesRepositorio.query(SQL_IMAGEN.CAMBIAR_FAVORITA, [imagenEliminar.codSitio])

            }
            return new HttpException("Imagen eliminada ", HttpStatus.OK);
        } catch (MiError) {
            throw new HttpException("Fallo al eliminar la imagen", HttpStatus.BAD_REQUEST);
            
        }
    }
}
