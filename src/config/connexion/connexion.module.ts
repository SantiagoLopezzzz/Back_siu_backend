import { Global, Module } from '@nestjs/common';
import { Acceso } from 'src/models/acceso/acceso';
import { Departamento } from 'src/models/departamento/departamentos';
import { Detalle } from 'src/models/detalles/detalles';
import { DetalleSitio } from 'src/models/detalles_sitio/detalles_sitio';
import { Imagen } from 'src/models/imagen/imagen';
import { Municipios } from 'src/models/municipios/Municipios';
import { Rol } from 'src/models/rol/rol';
import { Sitio } from 'src/models/sitios/sitios';
import { Usuario } from 'src/models/usuarios/usuario';
import { DataSource } from 'typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';


@Global()
@Module({
    imports:[],
    providers:[
        {provide:DataSource,
            inject:[],
            useFactory:async ()=>{
                try {
                    const poolConexion = new DataSource({
                        type:"postgres",
                        host:String(process.env.Host),
                        port:Number(process.env.Port),
                        username:String(process.env.user),
                        password:String(process.env.pasword),
                        database:String(process.env.Data_Base),
                        synchronize:true,
                        logging:true,
                        namingStrategy: new SnakeNamingStrategy(),
                        entities:[Departamento, Municipios, Rol, Usuario, Acceso, Detalle, DetalleSitio, Imagen, Sitio],//hoy 26/08
                    });
                    await poolConexion.initialize();
                    console.log("Conexion establecida con "+String(process.env.Data_Base));
                    return poolConexion;
                }catch(miError){
                    console.log("fallo al conectar la base de datos")
                    throw miError;
                }
            }
                   
        }
    ],
    exports:[DataSource]
})
export class ConnexionModule {}
