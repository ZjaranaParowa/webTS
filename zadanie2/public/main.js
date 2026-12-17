const txtTytul = document.getElementById("txtTytul");
const dtTermin = document.getElementById("dtTermin");
const btnDodaj = document.getElementById("btnDodaj");
const lista = document.getElementById("lista");
btnDodaj.addEventListener("click", dodaj);
function dodaj() {
    const tytul = txtTytul.value;
    const termin = dtTermin.value;
    const element = document.createElement("li");
    element.textContent = tytul + " - " + termin;
    lista.appendChild(element);
    txtTytul.value = "";
    dtTermin.value = "";
}
export {};
