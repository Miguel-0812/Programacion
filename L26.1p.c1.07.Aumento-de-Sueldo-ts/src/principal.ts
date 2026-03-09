/** En una empresa se asignará un aumento del 20% a todo el personal obrero y un 10% al personal administrativo.
 *La empresa necesita determinar cuánto es el total del monto adicional que deberá pagar en la próxima quincena.
* Al ser consultada por la forma como desean que se presente la salida, la empresa suministra el siguiente formato,
* informando que Juan (obrero) actualmente gana $100 
* Ana (obrero) gana $120, Lin (administrativo) gana $200
* Mary (obrero) gana $50 
* Carlos (administrativo) gana $150

* Juan tiene un aumento de $20
* Ana tiene un aumento de $24
* Lin tiene un aumento de $20
* Mary tiene un aumento de $10
* Carlos tiene un aumento de $15

* El total de monto adicional que debe pagar la empresa es de $89
*/

import Cl_Personal from "./Cl_Personal.js";
import Cl_Empresa from "./Cl_Empresa.js";

let e1 = new Cl_Personal ("Juan", 1, 100);
let e2 = new Cl_Personal ("Ana", 1, 120);
let e3 = new Cl_Personal ("Lin", 2, 200);
let e4 = new Cl_Personal ("Mary", 1, 50);
let e5 = new Cl_Personal ("Carlos", 2, 150);

let empresa = new Cl_Empresa();

// Procesar y obtener aumentos individuales
empresa.procesarPersonal(e1);
empresa.procesarPersonal(e2);
empresa.procesarPersonal(e3);
empresa.procesarPersonal(e4);
empresa.procesarPersonal(e5);

let a1 = e1.aumento();
let a2 = e2.aumento();
let a3 = e3.aumento();
let a4 = e4.aumento();
let a5 = e5.aumento();

// Salida según el formato solicitado
let salida = document.getElementById("salida");
if (salida) {
  salida.innerHTML = `
    ${e1.nombre} tiene un aumento de $${a1}<br>
    ${e2.nombre} tiene un aumento de $${a2}<br>
    ${e3.nombre} tiene un aumento de $${a3}<br>
    ${e4.nombre} tiene un aumento de $${a4}<br>
    ${e5.nombre} tiene un aumento de $${a5}<br>
    <br>
    El total de monto adicional que debe pagar la empresa es de $${empresa.totalAumento()}
  `;
}
    
  


