import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Municipios } from 'src/models/municipios/Municipios';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class MunicipioService {
    private municipioRepositorio: Repository<Municipios>

    constructor(private poolConexion: DataSource) {
        this.municipioRepositorio = poolConexion.getRepository(Municipios);
    }
    public async consultar(): Promise<any> {
        try {
            return this.municipioRepositorio.find({
                relations: ["codDepartamentoM"]
            });
        } catch (MiError) {
            console.log(MiError)
            throw MiError
        }
    }


    public async verificarDetalle(nombre: string): Promise<boolean> {
        try {
            const existe = await this.municipioRepositorio.findBy({ nombreMunicipio: nombre });
            return existe.length > 0;
        } catch (miError) {
            throw new HttpException('no hay envio de informacion ', HttpStatus.CONFLICT);
        }

    }
    public async registrar(objMunicipio: Municipios): Promise<any> {
        try {
            if (await this.verificarDetalle(objMunicipio.nombreMunicipio)) {
                return new HttpException('El municipio ya existe', HttpStatus.BAD_REQUEST);

            } else {
                return await this.municipioRepositorio.save(objMunicipio);

            }

        } catch (MiError) {
            throw new HttpException('Fallo al hacer el registro', HttpStatus.BAD_REQUEST);

        }


    }


    public async consultarUno(codigo: number): Promise<any> {
        try {
            return this.municipioRepositorio.findOneBy({ codMunicipio: codigo });
        } catch (miError) {
            throw new HttpException('Fallo al consultar el municipio', HttpStatus.BAD_REQUEST);

        }
    }


    public async actualizar(objMunicipio: Municipios, codigo: number): Promise<any> {
        try {
            if (await this.verificarDetalle(objMunicipio.nombreMunicipio)) {
                return new HttpException("El municipio ya existe", HttpStatus.BAD_REQUEST)

            } else {
                return await this.municipioRepositorio.update({ codMunicipio: codigo }, objMunicipio);

            }

        } catch (MiError) {
            throw new HttpException("fallo al actualizar el Municipio", HttpStatus.BAD_REQUEST)

        }

    }


    public async eliminar(codigo: number): Promise<any> {
        try {
            return this.municipioRepositorio.delete({ codMunicipio: codigo });

        } catch (MiError) {
            throw new HttpException("Fallo al eliminar el municipio", HttpStatus.BAD_REQUEST);

        }
    }

}
