import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Rol } from 'src/models/rol/rol';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class RolService {
    private rolRepository: Repository<Rol>;

    constructor(private poolConexion: DataSource){
        this.rolRepository = poolConexion.getRepository(Rol);
    }


    public async consultar(): Promise<any> {
        try {
            return this.rolRepository.find();
        } catch (MiError) {

            throw new HttpException('Fallo al consultar el rol', HttpStatus.BAD_REQUEST);
        }
    }


    public async vericarficarRol(nombre: string): Promise<boolean> {
            const existe = await this.rolRepository.findBy({ nombreRol: nombre });
            return existe.length > 0;

        
    }

    public async registrar(objRol: Rol): Promise<any>{
        try {
            if (await this.vericarficarRol(objRol.nombreRol)) {
                return new HttpException ('El rol ya existe', HttpStatus.BAD_REQUEST)
            } else {
                return await this.rolRepository.save(objRol);
            }
        } catch (error) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
        }

    }


    public async consultarUno(codigo: number):Promise<any>{
        try {
            return this.rolRepository.findOneBy({codRol:codigo});
        } catch (MiError) {
            throw new HttpException('Fallo al conusltar el rol', HttpStatus.BAD_REQUEST);
        }
    }



    public async actualizar(objRol: Rol, codigo: number):Promise<any>{
        try {
            if (await this.vericarficarRol(objRol.nombreRol)) {
                return new HttpException("El rol ya existe ", HttpStatus.BAD_REQUEST);
            } else {
                const objActualizar = await this.rolRepository.update({codRol: codigo},objRol);
                return new HttpException({mensaje:"Rol actualizado ", objeto: objActualizar},HttpStatus.OK);
            }
        } catch (MiError) {
            throw new HttpException('Fallo al actualizar el rol', HttpStatus.BAD_REQUEST);
        }
    }

    public async eliminar(codigo:number):Promise<any>{
        try {
            return this.rolRepository.delete({codRol:codigo});
        } catch (MiError) {
            throw new HttpException('Fallo al eliminar el rol', HttpStatus.BAD_REQUEST);
        }
    }

}
