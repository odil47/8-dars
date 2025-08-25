
let son = [2, 4, 9, 10, 45, 67, 8, 90]

let juftsonlar = []

console.log(son);



for (let forr = 0; forr <= son.length ; forr++) {
    if (son[forr] % 2===0) {
        juftsonlar.push(son[forr])
        
    }
}

console.log(juftsonlar);