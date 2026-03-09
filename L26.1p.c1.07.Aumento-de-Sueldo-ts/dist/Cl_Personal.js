//Cl_Personal.ts
export default class Cl_Personal {
    constructor(nombre, tipo, gana) {
        this._nombre = "";
        this._tipo = 1;
        this._gana = 1;
        this.nombre = nombre;
        this.tipo = tipo;
        this.gana = gana;
    }
    set nombre(_nombre) {
        this._nombre = _nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set gana(gana) {
        this._gana = +gana;
    }
    get gana() {
        return this._gana;
    }
    aumento() {
        if (this.tipo == 1)
            return this.gana * 0.2;
        else if (this.tipo == 2)
            return this.gana * 0.1;
        else
            return 0;
    }
}
