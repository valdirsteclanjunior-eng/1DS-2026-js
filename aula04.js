//LAÇO DE REPETIÇÃO FOR

//CONTAGEM REGRESIVA
for (let i = 10; i>=  0; i--){
    console.log(`${i}...`);
}

console.log("foi...");

//CONTAGEM DE ESTRELAS
for(let i = 0; i <= 5; i++) {
    console.log("⭐".repeat(i));
}

const cartas = ["♠️", "❤️", "♦️", "♣️"];

for( i=0; i<=3; i++){
    const sorteada = cartas [Math. floor(Math.random() * cartas.length)];
    console.log(`naipe ${i + 1}: ${sorteada}`)
}