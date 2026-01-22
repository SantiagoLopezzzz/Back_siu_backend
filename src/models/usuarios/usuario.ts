import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Rol } from "../rol/rol";
import { Acceso } from "../acceso/acceso";
import { Sitio } from "../sitios/sitios";


@Entity("usuarios", {schema: "public"})
export class Usuario {

    @PrimaryGeneratedColumn({type: "integer", name: "cod_usuario"})
    public codUsuario: number;

    @Column({type: "varchar", length: 250, name: "nombre_usuario", nullable:false})
    public nombreUsuario: string;

    @Column({type: "date",  name: "fecha_nacimiento_usuario", default: new Date(Date.now())})
    public fechaNacimientoUsuario: Date;

    @Column({type: "varchar", length: 250, name: "telefono_usuario", nullable: false  })
    public telefonoUsuario: string;

    @Column({type: "integer",  name: "genero_usuario", nullable:false})
    public generoUsuario: number;

    @Column({type: "integer",  name: "cod_rol", nullable:false})
    public codRol: number;


    @OneToMany(() => Sitio, (sitios) => sitios.codUsuarioM)
    public sitios ?: Sitio[];


    @ManyToOne(() => Rol, (roles) => roles.usuarioR, {
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
    })
    
    @JoinColumn({name:"cod_rol", referencedColumnName: "codRol"})
    public codRolU ?: Rol[];

    @OneToOne(() => Acceso, (objAcceso: Acceso) => objAcceso.codUsuarioA)
    public acceso?: Acceso;


    @JoinColumn({name:"cod_sitio", referencedColumnName: "cod_sitio"})
    public codSitioU ?: Sitio[];
      

    constructor(cod: number, nom: string, fecha: Date, tel: string, gen: number, codRo: number){
        this.codUsuario = cod,
        this.nombreUsuario = nom,
        this.fechaNacimientoUsuario = fecha,
        this.telefonoUsuario = tel,
        this.generoUsuario = gen,
        this.codRol = codRo
    }


}
