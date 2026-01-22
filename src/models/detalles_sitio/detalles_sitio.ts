import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Detalle } from "../detalles/detalles";
import { Sitio } from "../sitios/sitios";


@Entity("detalle_sitios", {schema: "public"})
export class DetalleSitio {
    @PrimaryGeneratedColumn({type: "integer", name: "cod_detalle_sitio"})
    public codDetalleSitio: number;
    @Column({type: "text", name: "valor_detalle_sitio", nullable:false})
    public valornDetalleSitio: string;
    @Column({type: "integer", name: "cod_detalle", nullable:false})
    public codDetalle: number;
    @Column({type: "integer", name: "cod_sitio", nullable:false})
    public codSitio: number;
    
    @ManyToOne(() => Sitio, (sitio) => sitio.detalles, {
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
    })
    @JoinColumn({ name: "cod_sitio", referencedColumnName: "codSitio" })
    public codSitioM: Sitio;



    @ManyToOne(() => Detalle, (detalles) => detalles.detallesS,{
        onDelete:"RESTRICT",
        onUpdate:"CASCADE"
    })

    @JoinColumn({name:"cod_detalle", referencedColumnName: "codDetalle"})
    public codDetalleD ?: Detalle[];




    constructor(cod: number, val: string, codDe:number, codSit: number){
        this.codDetalleSitio = cod,
        this.valornDetalleSitio = val,
        this.codDetalle = codDe,
        this.codSitio = codSit
    }
}