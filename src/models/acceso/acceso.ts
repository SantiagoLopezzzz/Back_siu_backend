import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn} from "typeorm";
import { Usuario } from "../usuarios/usuario";

@Entity("acceso", {schema:'public'})
export class Acceso {


    @PrimaryColumn({ type: "integer", name: "cod_usuario" })
    public codUsuario: number;

    @Column({ type: "varchar", name: "nombre_acceso", length: 250, nullable: false })
    public nombreAcceso: string;
    
    @Column({ type: "varchar", name: "clave_acceso", length: 500, nullable: false })
    public claveAcceso: string;

    @OneToOne(()=> Usuario, (objUsuario)=>objUsuario.acceso,{
        onDelete:"RESTRICT",
        onUpdate:"CASCADE"
    })

    @JoinColumn({name:"cod_usuario", referencedColumnName: "codUsuario"})
    public codUsuarioA ?: Usuario[];
    

    constructor(cod: number, nom: string, clave:string){
        this.codUsuario= cod;
        this.nombreAcceso = nom;
        this.claveAcceso = clave;
        

    }

}
