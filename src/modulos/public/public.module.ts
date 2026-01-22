import { Module } from '@nestjs/common';
import { AccessModule } from './access/access.module';
import { RegistrosModule } from './registros/registros.module';
import { RouterModule, Routes } from '@nestjs/core';

const ruta: Routes =[
    {
        path:"public",
        children:[
            AccessModule,
            RegistrosModule
        ]
    }
]

@Module({
    imports:[AccessModule, RegistrosModule, RouterModule.register(ruta)],
    exports:[RouterModule]
})
export class PublicModule {}
