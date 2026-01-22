import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { hashSync } from 'bcryptjs';
import { Acceso } from 'src/models/acceso/acceso';
import { Usuario } from 'src/models/usuarios/usuario';
import GenerarToken from 'src/utilities/generarToken';
import { DataSource, Repository } from 'typeorm';
import { ACCESO_SQL } from './register_sql';

@Injectable()
export class RegistrosService {
    private usuarioRepository: Repository<Usuario>;
    private accesoRepository: Repository<Acceso>;

    constructor(private poolconnexion: DataSource) {
        this.usuarioRepository = poolconnexion.getRepository(Usuario);
        this.accesoRepository = poolconnexion.getRepository(Acceso);
    }

    public async nuevoUsuario(objAcceso: Acceso, objUsuario: Usuario): Promise<any> {

        try {
            const usuarioExiste = await this.accesoRepository.findBy({ nombreAcceso: objAcceso.nombreAcceso });
            if (usuarioExiste.length == 0) {
                let codigoUsuario = (await this.usuarioRepository.save(objUsuario)).codUsuario;

                const claveCifrada = hashSync (objAcceso.claveAcceso);
                objAcceso.codUsuario = codigoUsuario;
                objAcceso.claveAcceso = claveCifrada;

                await this.accesoRepository.save(objAcceso);

                let datoSesion = await this.accesoRepository.query(ACCESO_SQL.DATOS_SESSION,[codigoUsuario])
                const token = GenerarToken.procesarRespuesta(datoSesion[0]);
                if (token !== '') {
                    return new HttpException ({"tokenApp": token}, HttpStatus.OK);
                } else {
                    return new HttpException("Fallo al realizar la autenticacion", HttpStatus.METHOD_NOT_ALLOWED);
                }
                
            
            } else {
                return new HttpException("ya existe usuario", HttpStatus.NOT_ACCEPTABLE);
            }
        } catch (miError) {
            throw new HttpException("fallo al registrar el usuario", HttpStatus.CONFLICT);
        }


    }


}
