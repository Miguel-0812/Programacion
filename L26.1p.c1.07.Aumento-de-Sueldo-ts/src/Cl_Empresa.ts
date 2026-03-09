//Cl_Empresa.ts

import Cl_Personal from "./Cl_Personal.js";

export default class Cl_Empresa{
    private acAumento: number;

    constructor(){
        this.acAumento = 0;
    }
    procesarPersonal(personal: Cl_Personal): void{

        this.acAumento+= personal.aumento();  
    }

    totalAumento(): number{
        return this.acAumento;
    }

}