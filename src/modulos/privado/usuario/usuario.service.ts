import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Usuario } from 'src/models/usuarios/usuario';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class UsuarioService {
    private usuarioRepository : Repository<Usuario>;

    constructor(private poolConexion: DataSource){
        this.usuarioRepository= poolConexion.getRepository(Usuario);
    }
    
    public async consultar(): Promise<any> {
        try {
            return this.usuarioRepository.find();
        } catch (MiError) {

            throw new HttpException('Fallo al consultar el usuario', HttpStatus.BAD_REQUEST);
        }
    }

    public async verificarDetalle(nombre:string):Promise<boolean>{
        try{
        const existe = await this.usuarioRepository.findBy({nombreUsuario: nombre});
        return existe.length > 0;
        }catch(miError) {
            throw new HttpException('no hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objUsuario: Usuario):Promise<any> { 
        try {
            if (await this.verificarDetalle(objUsuario.nombreUsuario)) {
                return new HttpException('El Usuario ya existe', HttpStatus.BAD_REQUEST);
                
            } else {
                return await this.usuarioRepository.save(objUsuario);
                
            }
            
        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
            
        }


    }

    
    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.usuarioRepository.findOneBy({codUsuario : codigo});
        } catch (miError) {
            throw new HttpException('Fallo al consultar el usuario', HttpStatus.BAD_REQUEST);
            
        }
    }

    
    public async actualizar (objUsuario:Usuario, codigo: number):Promise<any>{
        try {
            if(await this.verificarDetalle(objUsuario.nombreUsuario)){
                return new HttpException("El Usuario ya existe", HttpStatus.BAD_REQUEST)

            }else{
                const objActualizado= this.usuarioRepository.update({codUsuario: codigo}, objUsuario);
                return new HttpException({mensaje: "Usuario actualizado ", objeto: objActualizado }, HttpStatus.OK);
                
            }
            
        } catch (MiError) {
            throw new HttpException("fallo al actualizar Usuario", HttpStatus.BAD_REQUEST)
            
        }

    }

    
    public async eliminar(codigo: number): Promise<any>{
        try {
            return this.usuarioRepository.delete({codUsuario: codigo});
            
        } catch (MiError) {
            throw new HttpException("Fallo al eliminar el detalle", HttpStatus.BAD_REQUEST);
            
        }
    }
}
