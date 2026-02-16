const numeri = new Set(); // set è un tipo di contenitore che non ammette valori duplicati

while (numeri.size < 5) { // while (finchè) e non for perché non sappiamo quante volte va ripetuto il ciclo essendo che i numeri devono essere tutti diversi (se due numeri sono uguali il set lo scarta e ripete il ciclo), con for facciamo esattamente 5 giri 
  numeri.add(Math.floor(Math.random() * 101)); // Math.random() genera un numero casuale / Math.floor(...) arrotonda per difetto togliendo i decimali / .add aggiunge quel numero al set 
}

const [numeroUno, numeroDue, numeroTre, numeroQuattro, numeroCinque] = [...numeri]; // ... è l'operatore di spread che apre e trasforma il set in un array, così possiamo assegnare i valori del set a delle variabili con la destrutturazione (destructuring)

console.log(numeroUno, numeroDue, numeroTre, numeroQuattro, numeroCinque);