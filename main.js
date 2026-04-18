import { Dispositivo, Telefono } from './Dispositivo.js';
import { simularDescarga } from './operaciones.js';

console.log("PRUEBA DE CLASES");

const equipoBasico = new Dispositivo();
equipoBasico.encender();

console.log("------------------------");

const miCelular = new Telefono("TechBrand", "X200", "Android");
miCelular.encender(); 
miCelular.hacerLlamada("Contacto de Prueba"); 

console.log("PRUEBA ASiNCRONA");

async function ejecutarProceso() {
    try {
        const resultado = await simularDescarga(true); 
        console.log("RESULTADO:", resultado.mensaje);
    } catch (error) {
        console.error("FALLA:", error.mensaje);
    }
}

ejecutarProceso();