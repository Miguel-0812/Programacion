//Cl_Empresa.ts
export default class Cl_Empresa {
    constructor() {
        this.acAumento = 0;
    }
    procesarPersonal(personal) {
        this.acAumento += personal.aumento();
    }
    totalAumento() {
        return this.acAumento;
    }
}
