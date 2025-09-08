# 🏆 Calculadora de Partidas Rankeadas

Este projeto foi desenvolvido como parte do **2º desafio da DIO (Digital Innovation One)**.  
O objetivo é treinar lógica de programação com **JavaScript**, utilizando:

- Variáveis  
- Operadores  
- Laços de repetição  
- Estruturas de decisão  
- Funções  

---

## 🎯 Objetivo do Desafio

Criar uma função que recebe como parâmetro a quantidade de **vitórias** e **derrotas** de um jogador.  
O cálculo do saldo deve ser feito assim:

```
saldo = vitórias - derrotas
```

Com base na quantidade de vitórias, o jogador é classificado em um nível específico.

---

## 🧩 Regras de Classificação

- Menos de 10 vitórias → **Ferro**  
- Entre 11 e 20 vitórias → **Bronze**  
- Entre 21 e 50 vitórias → **Prata**  
- Entre 51 e 80 vitórias → **Ouro**  
- Entre 81 e 90 vitórias → **Diamante**  
- Entre 91 e 100 vitórias → **Lendário**  
- 101 vitórias ou mais → **Imortal**  

---

## 🖥️ Exemplo de Saída

No final, o programa exibe a seguinte mensagem:

```
O Herói tem de saldo 140 vitórias! Está no nível Imortal.
```


---

## 📜 Código Utilizado

```javascript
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

```

## 🛠️ Tecnologias Utilizadas

- JavaScript

- Node.js


## 📌 Autor

Desenvolvido por Lucas (Apheru Dev) 👨‍💻🔥

Projeto feito com foco em aprendizado e prática de lógica de programação.
