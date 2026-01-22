import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Departamento } from 'src/models/departamento/departamentos';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class DepartamentoService {
    private departamentoRepositorio: Repository<Departamento>;

    constructor(private poolConexion: DataSource) {
        this.departamentoRepositorio = poolConexion.getRepository(Departamento);
    }
    public async consultar(): Promise<any> {
        try {
            return this.departamentoRepositorio.find();
        } catch (MiError) {
            console.log(MiError)
            throw MiError
        }
    }

    public async vericarficarDepartamento(nombre: string): Promise<boolean> {
        const existe = await this.departamentoRepositorio.findBy({ nombreDepartamento: nombre });
        return existe.length > 0;

    
}

public async registrar(objDepart: Departamento): Promise<any>{
    try {
        if (await this.vericarficarDepartamento(objDepart.nombreDepartamento)) {
            return new HttpException ('El rol ya existe', HttpStatus.BAD_REQUEST)
        } else {
            return await this.departamentoRepositorio.save(objDepart);
        }
    } catch (error) {
        throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);
    }

}


public async consultarUno(codigo: number):Promise<any>{
    try {
        return this.departamentoRepositorio.findOneBy({codDepartamento:codigo});
    } catch (MiError) {
        throw new HttpException('Fallo al conusltar el departamento', HttpStatus.BAD_REQUEST);
    }
}



public async actualizar(objDepart: Departamento, codigo: number):Promise<any>{
    try {
        if (await this.vericarficarDepartamento(objDepart.nombreDepartamento)) {
            return new HttpException("El Departamento ya existe ", HttpStatus.BAD_REQUEST);
        } else {
            return await this.departamentoRepositorio.update({codDepartamento: codigo},objDepart);

        }
    } catch (MiError) {
        throw new HttpException('Fallo al actualizar el Departamento', HttpStatus.BAD_REQUEST);
    }
}

public async eliminar(codigo:number):Promise<any>{
    try {
        return this.departamentoRepositorio.delete({codDepartamento:codigo});
    } catch (MiError) {
        throw new HttpException('Fallo al eliminar el departamento', HttpStatus.BAD_REQUEST);
    }
}
}
