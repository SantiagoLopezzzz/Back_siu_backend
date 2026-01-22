import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Municipios } from "../municipios/Municipios";

@Entity("departamentos", { schema: 'public' })
export class Departamento {
    @PrimaryGeneratedColumn({ type: "integer", name: "cod_departamento" })
    public codDepartamento: number;
    
    @Column({ type: "varchar", name: "nombre_departamento", length: 250, nullable: false })
    public nombreDepartamento: string;

    @Column({ type: "integer", name: "estado_departamento", nullable: true })
    public estadoDepartamento: number;

    @OneToMany(() => Municipios, (municipio) => municipio.codDepartamentoM)
    public municipios?: Municipios[];

    constructor(cod: number, nom: string, esta: number) {

        this.codDepartamento = cod;
        this.nombreDepartamento = nom;
        this.estadoDepartamento = esta;


    }
}
