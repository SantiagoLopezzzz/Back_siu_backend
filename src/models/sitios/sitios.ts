import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Municipios } from "../municipios/Municipios";
import { Imagen } from "../imagen/imagen";
import { Usuario } from "../usuarios/usuario";
import { DetalleSitio } from "../detalles_sitio/detalles_sitio";


@Entity("sitios", {schema: "public"})
export class Sitio {
    @PrimaryGeneratedColumn({type: "integer", name: "cod_sitio"})
    public codSitio: number;

    @Column({type: "varchar", length: 250, name: "nombre_sitio", nullable:false})
    public nombreSitio: string;

    @Column({type: "json", name: "ubicacion_sitio", nullable:false})
    public ubicacionSitio: JSON;

    @Column({type: "text", name: "area_sitio", nullable:false})
    public areaSitio: string;

    @Column({type: "integer", name: "cod_usuario", nullable:false})
    public codUsuario: number;

    @Column({type: "integer", name: "cod_municipio", nullable:false})
    public codMunicipio: number;



    @ManyToOne(() => Usuario, (usuario) => usuario.sitios, {
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
    })

    @JoinColumn({ name: "cod_usuario", referencedColumnName: "codUsuario" })
    public codUsuarioM: Usuario;

    @ManyToOne(() => Municipios, (municipio) => municipio.sitios, {
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
    })

    @JoinColumn({ name: "cod_municipio", referencedColumnName: "codMunicipio"  })
    public codMunicipioM: Municipios;



    @OneToMany(() => DetalleSitio, (detalle_sitios) => detalle_sitios.codSitioM)
    public detalles ?: DetalleSitio[];

    @OneToMany(() => Imagen, (imagenes) => imagenes.codSitioI)
    public imagenes ?: Imagen[];


    constructor(cod: number, nom: string, ubi: JSON, area: string, codUs: number, codMun: number){
        this.codSitio = cod,
        this.nombreSitio = nom,
        this.ubicacionSitio = ubi,
        this.areaSitio = area,
        this.codUsuario = codUs,
        this.codMunicipio = codMun

    }

}