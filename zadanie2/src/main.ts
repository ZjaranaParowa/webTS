import TodoEntry from "./TodoEntry.js";

const txtTytul = document.getElementById("txtTytul") as HTMLInputElement;
const dtTermin = document.getElementById("dtTermin") as HTMLInputElement;
const btnDodaj = document.getElementById("btnDodaj") as HTMLInputElement;
const lista = document.getElementById("lista") as HTMLInputElement;

btnDodaj.addEventListener("click", dodaj);

function dodaj(): void{
    const tytul = txtTytul.value;
    const termin = dtTermin.value;

const element = document.createElement("li");
element.textContent = tytul+" - "+termin;
lista.appendChild(element);
txtTytul.value = "";
dtTermin.value = "";
}