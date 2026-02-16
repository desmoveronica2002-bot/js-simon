//nascondo i campi di input per inserire i numeri
const numDaInserire = document.getElementById("answers-form");
numDaInserire.style.display = "none"; // nascondo i campi di input all'inizio



// genero 5 numeri casuali tra 0 e 100, tutti diversi tra loro, e li stampo in console

const numeri = new Set(); // set è un tipo di contenitore che non ammette valori duplicati

while (numeri.size < 5) { // while (finchè) e non for perché non sappiamo quante volte va ripetuto il ciclo essendo che i numeri devono essere tutti diversi (se due numeri sono uguali il set lo scarta e ripete il ciclo), con for facciamo esattamente 5 giri 
  numeri.add(Math.floor(Math.random() * 50 + 1)); // Math.random() genera un numero casuale / Math.floor(...) arrotonda per difetto togliendo i decimali / .add aggiunge quel numero al set 
}

const numeriArray = [...numeri]; // ... è l'operatore di spread che apre e trasforma il set in un array, così possiamo assegnare i valori del set a delle variabili con la destrutturazione (destructuring)

console.log(numeriArray); // stampo in console l'array dei numeri generati



// rendo visibili i numeri generati in pagina
const listaNumeri = document.getElementById("numbers-list");

let numero="";

for (let i=0; i < numeriArray.length; i++) {
    numero += `<li>${numeriArray[i]}</li>`; // creo una stringa con i numeri generati, ogni numero è racchiuso in un tag <li> per essere visualizzato come elemento di una lista
}

listaNumeri.innerHTML = numero; // innerHTML permette di scrivere l'elemento dentro html



// dopo 30 secondi i numeri scompaiono e appaiono i campi di input per inserire i numeri

setTimeout(function() {
  listaNumeri.innerHTML = ""; // svuoto la lista dei numeri
  const numDaInserire = document.getElementById("answers-form");
  numDaInserire.style.display = "block"; // mostro i campi di input
}, 5000);