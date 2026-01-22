import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Acceso } from 'src/models/acceso/acceso';
import { DataSource, Repository } from 'typeorm';
import { ACCESO_SQL } from '../registros/register_sql';
import GenerarToken from 'src/utilities/generarToken';
import { compareSync } from 'bcryptjs';

@Injectable()
export class AccessService {
    private acccesoRepository: Repository<Acceso>;


    constructor(private poolconnexion: DataSource) {
        this.acccesoRepository = poolconnexion.getRepository(Acceso);
    }

    public  async sesion(objAcceso: Acceso): Promise<any>{
        const usuarioExiste = await this.acccesoRepository.findBy({ nombreAcceso: objAcceso.nombreAcceso});
        console.log(objAcceso);
        
        if (usuarioExiste.length != 0) {
            let claveAcceso = usuarioExiste[0].claveAcceso;
            if (compareSync(objAcceso.claveAcceso, claveAcceso)) {
                try {
                    let datoSesion = await this.acccesoRepository.query(ACCESO_SQL.DATOS_SESSION,[usuarioExiste[0].codUsuario] );

                    let tokenSistema = GenerarToken.procesarRespuesta(datoSesion[0]);
                    if (tokenSistema != "") {
                        return new HttpException({ "tokenApp": tokenSistema}, HttpStatus.OK);
                    } else {
                        return new HttpException("Fallo al generar la autentificacion", HttpStatus.CONFLICT);
                    }
                } catch (miError) {
                    throw  new HttpException(" Fallo al consultar la informacion ", HttpStatus.CONFLICT);
                }
            } else {
                return new HttpException("las claves no coinciden  ", HttpStatus.NOT_ACCEPTABLE);
            }
        } else {
           return new HttpException("usuario no registrado ", HttpStatus.BAD_REQUEST);
        }
    }
}
