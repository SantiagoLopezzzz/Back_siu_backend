import { existsSync, readFileSync, unlinkSync } from "fs";
import  rutasImagen from '../../../utilities/dominios/var_imagenes';
import { Imagen } from "src/models/imagen/imagen";
import AdministrarImagen from "src/utilities/funciones/administrarImagenes";


class imagenVerificar {

    public static consultarBase64(registro: Imagen[]): Imagen[] {
        let base64 = "";

        registro.map((objImagen) =>{
            let rutaUbicacionImagen = rutasImagen.rutaFotosSistema + objImagen.nombrePrivadoImagen;
            if (existsSync(rutaUbicacionImagen)) {
                let imagenDimensionada = rutasImagen.rutaFotosTemporal+objImagen.nombrePrivadoImagen;
                AdministrarImagen.gestionarTamanioImagen(rutaUbicacionImagen, 500, imagenDimensionada);
                base64 = readFileSync(imagenDimensionada, "base64");
                unlinkSync(imagenDimensionada);
            } else {
                base64 = readFileSync(rutasImagen.fotoDefecto, "base64");
            }
            objImagen.base64Imagen = base64;
        });

        return registro;
    }
}
export default imagenVerificar;