 // JavaScript kommer senere
function visTips() {
  document.getElementById("melding").textContent = "Prøv en kort tur i dag!";
}

function tilbakestill() {
  document.getElementById("melding").textContent =
    "Trykk på knappen for et tips.";
}

function visTips() {
  let tips = "Prøv noe nytt i dag!";
  document.getElementById("melding").textContent = tips;
}

document.getElementById("melding").style.color = "darkgreen";

let antallKlikk = 0;

function tellKlikk() {
  antallKlikk = antallKlikk + 1;
  document.getElementById("teller").textContent = antallKlikk;
}

function nullstillTeller() {
  antallKlikk = 0;
  document.getElementById("teller").textContent = antallKlikk;
}