import { Module } from '@nestjs/common';
import { DepartamentoModule } from './departamento/departamento.module';
import { MunicipioModule } from './municipio/municipio.module';
import { RolModule } from './rol/rol.module';
import { RouterModule, Routes } from '@nestjs/core';
import { DetalleModule } from './detalle/detalle.module';
import { DetalleSitioModule } from './detalle_sitio/detalle_sitio.module';
import { ImagenesModule } from './imagenes/imagenes.module';
import { SitioModule } from './sitio/sitio.module';
import { UsuarioModule } from './usuario/usuario.module';

const ruta:Routes=[
    {
        path:"privado",
        children:[
            DepartamentoModule,
            MunicipioModule,
            RolModule,
            DetalleModule,
            SitioModule,
            DetalleSitioModule,
            UsuarioModule,
            ImagenesModule,
        ]
    }
]
@Module({
    imports:[DepartamentoModule, MunicipioModule, RolModule, DetalleModule, RouterModule.register(ruta),  DetalleSitioModule, ImagenesModule, SitioModule, UsuarioModule],
    exports:[RouterModule]
})
export class PrivadoModule {}
