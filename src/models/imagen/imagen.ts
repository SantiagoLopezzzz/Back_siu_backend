import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Sitio } from "../sitios/sitios";


@Entity("imagenes", {schema: "public"})
export class Imagen {
    @PrimaryGeneratedColumn({type:"integer", name: "cod_imagen"})
    public codImagen: number;

    @Column({type: "integer", name: "tamano_imagen", nullable:false})
    public tamanoImagen: number;

    @Column({type: "varchar", length:250, name: "formato_imagen", nullable:false})
    public formatoImagen: string;

    @Column({type: "varchar", length:250, name: "nombre_publico_imagen", nullable:false})
    public nombrePublicoImagen: string;

    @Column({type: "varchar", length:250, name: "nombre_privado_imagen", nullable:false})
    public nombrePrivadoImagen: string;


    @Column({type: "integer", name: "favorito_imagen", nullable:true, default:2})
    public favoritoImagen: number;


    @Column({type: "integer", name: "cod_sitio", nullable:false})
    public codSitio: number;


    @ManyToOne(() => Sitio, (sitio) => sitio.imagenes, {
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
    })
    @JoinColumn({ name: "cod_sitio", referencedColumnName: "codSitio" })
    public codSitioI: Sitio;


    public base64Imagen?: string;

    constructor(cod: number, nom: string, tamano: number, formato: string, nomPublic: string, nomPri: string, fav: number, codSit: number){
        this.codImagen = cod,
        this.tamanoImagen = tamano,
        this.formatoImagen = formato,
        this.nombrePublicoImagen = nomPublic,
        this.nombrePrivadoImagen = nomPri,
        this.favoritoImagen = fav,
        this.codSitio = codSit
    }

}
