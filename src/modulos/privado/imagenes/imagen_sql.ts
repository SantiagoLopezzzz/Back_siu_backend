export const SQL_IMAGEN ={
    CAMBIAR_FAVORITA: "UPDATE set favorito_imagen=1 \
    WHERE cod_sitio =$1 AND cod_imagen = (SELECT cod_imagen FROM imagenes WHERE cod_sitio=$1 ORDER BY DESC LIMIT 1)",
}