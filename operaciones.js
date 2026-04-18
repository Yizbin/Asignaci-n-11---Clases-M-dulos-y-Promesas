export function simularDescarga(exito) {
    return new Promise((resolve, reject) => {
        console.log("Iniciando descarga de actualización...");
        
        setTimeout(() => {
            if (exito) {
                resolve({ codigo: 200, mensaje: "¡Actualización descargada e instalada con éxito!" });
            } else {
                reject({ codigo: 500, mensaje: "Error: Se perdió la conexión durante la descarga." });
            }
        }, 1500);
    });
}