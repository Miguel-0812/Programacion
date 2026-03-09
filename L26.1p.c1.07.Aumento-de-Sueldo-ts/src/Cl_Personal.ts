//Cl_Personal.ts
    export default class Cl_Personal{
        private _nombre: string = "";
        private _tipo : number = 1;
        private _gana : number = 1;
    
        constructor(nombre: string, tipo: number, gana: number){
            this.nombre = nombre;
            this.tipo = tipo;
            this.gana = gana;
         }
         set nombre(_nombre: string){
            this._nombre = _nombre;
         }
         get nombre(): string{
            return this._nombre;
         }
         set tipo(tipo: number){
            this._tipo = tipo;
         }
         get tipo():number{
           return this._tipo;
         }
         set gana(gana: number){
            this._gana = +gana;
         }
         get gana():number {
            return this._gana;
         }
         aumento():number{
            if (this.tipo== 1)
            return this.gana*0.2
            else 
                if (this.tipo==2)
                return this.gana*0.1
                else return 0;
         }

        
    }