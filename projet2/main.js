let Myke={
    nom: "Myke tyson",
    vie: 125,
    attaque: 15,
    Précision: 0.75
}

let Emmanuel= {
    nom: "Emmanuel macron",
    vie: 95,
    attaque: 9,
    Précision: 0.45
}



function Mattague(Myke, Emmanuel) {
  if (Math.random() < Myke.Précision) {
    console.log("MYKE TYSON TOUCHE SON COUP");
    Emmanuel.vie -= Myke.attaque;
  } else {
    console.log("MYKE RATE SON COUP");
  }
}

function Eattaque(Myke, Emmanuel) {
  if (Math.random() < Emmanuel.Précision) {
    console.log("EMMANUEL MACRON TOUCHE ?");
    Myke.vie -= Emmanuel.attaque;
  } else {
    console.log("MANU RATE SON COUP");
  }
}



console.log
while (Myke.vie > 0 && Emmanuel.vie > 0) {
  Mattague(Myke, Emmanuel);
  console.log("Vie Emmanuel :", Emmanuel.vie);

  if (Emmanuel.vie <= 0) break;

  Eattaque(Myke, Emmanuel);
  console.log("Vie Myke :", Myke.vie);
}

if (Myke.vie > 0) {
  console.log("MYKE REMPORTE L'AFFRONTEMENT!!!!");
} else {
  console.log("MACRON GAGNE LE COMBAT?????");
}