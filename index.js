function gerarSaldo(vitorias, derrotas) {
    let resultado = vitorias - derrotas
    return resultado
}

let saldoVitorias = gerarSaldo(300, 160)

function calcularRank() {
    let vitorias = saldoVitorias
    let rank
    if (vitorias < 10) {
        rank = "Ferro"
    } else if (vitorias >= 11 && vitorias <= 20) {
        rank = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50) {
        rank = "Prata"
    } else if (vitorias >= 51 && vitorias <= 80) {
        rank = "Ouro"
    } else if (vitorias >= 81 && vitorias <= 90) {
        rank = "Diamante"
    } else if (vitorias >= 91 && vitorias <= 100) {
        rank = "Lendário"
    } else {
        rank = "Imortal"
    }

    return rank
}


let nivel = calcularRank()

function main() {
    console.log(`O Herói tem de saldo ${saldoVitorias} vitórias! Está no nivel ${nivel}.`)
}

main()