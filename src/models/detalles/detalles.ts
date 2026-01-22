import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { DetalleSitio } from "../detalles_sitio/detalles_sitio";


@Entity("detalles", {schema: 'public'})
export class Detalle {
    @PrimaryGeneratedColumn({type:"integer", name: "cod_detalle"})
    public codDetalle: number;
    @Column({type: "varchar", length :250 , name: "nombre_detalle", nullable:false})
    public nombreDetalle: string;
    @Column({type: "text", name: "descripcion_detalle", nullable:false})
    public descripcionDetalle: string;




    @OneToMany(() => DetalleSitio, (detalle_sitios) => detalle_sitios.codDetalleD)
    public detallesS ?: DetalleSitio[];


    constructor(cod: number, nom: string, des: string){
        this.codDetalle = cod,
        this.nombreDetalle = nom,
        this.descripcionDetalle = des
    }
}