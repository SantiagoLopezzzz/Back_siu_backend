import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Departamento } from "../departamento/departamentos";
import { Sitio } from "../sitios/sitios";

@Entity("municipios", { schema: 'public' })
export class Municipios {

    @PrimaryGeneratedColumn({ type: "integer", name: "cod_municipio" })
    public codMunicipio: number;

    @Column({ type: "integer", name: "cod_departamento" })
    public codDepartamento: number;
    
    @ManyToOne(() => Departamento, (departamento) => departamento.municipios,{
        onDelete:"RESTRICT",
        onUpdate:"CASCADE"
    })
    @JoinColumn([{ name: "cod_departamento",referencedColumnName:"codDepartamento" }])
    public codDepartamentoM ?: Departamento;


    @OneToMany(() => Sitio, (sitios) => sitios.codMunicipioM)
    public sitios ?: Sitio[];

    @Column({ type: "varchar", name: "nombre_municipio", length: 250, nullable: false })
    public nombreMunicipio: string;

    @Column({ type: "integer", name: "capital_municipio" })
    public capitalMunicipio: number;


    constructor(codMun: number, codDepar: number, nom: string, cap: number) {
        this.codMunicipio = codMun;
        this.codDepartamento = codDepar;
        this.nombreMunicipio = nom;
        this.capitalMunicipio = cap;

    }

}
