export class Dispositivo {
    #numeroSerie;

    constructor(marca = "Genérica", modelo = "Desconocido") {
        this.marca = marca;
        this.modelo = modelo;
        this.#numeroSerie = Math.floor(Math.random() * 10000);
    }

    encender() {
        console.log(`Encendiendo dispositivo: ${this.marca} ${this.modelo}...`);
        this.#verificarSistema(); 
    }

    #verificarSistema() {
        console.log(`[Log del Sistema]: Número de serie #${this.#numeroSerie} verificado correctamente.`);
    }
}

export class Telefono extends Dispositivo {
    constructor(marca, modelo, sistemaOperativo) {
        super(marca, modelo); 
        this.sistemaOperativo = sistemaOperativo;
    }

    hacerLlamada(contacto) {
        console.log(`Llamando a ${contacto} desde un dispositivo con ${this.sistemaOperativo}...`);
    }
}