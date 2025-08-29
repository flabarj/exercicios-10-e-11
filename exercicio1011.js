// ==================== AULA 10 ====================

// 1) Soma de Matrizes 3x3
function somarMatrizes(m1, m2) {
  let resultado = [];
  for (let i = 0; i < m1.length; i++) {
    resultado[i] = [];
    for (let j = 0; j < m1[i].length; j++) {
      resultado[i][j] = m1[i][j] + m2[i][j];
    }
  }
  return resultado;
}

let matriz1 = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];

let matriz2 = [
  [9,8,7],
  [6,5,4],
  [3,2,1]
];

console.log("1) Soma de Matrizes:");
console.log(somarMatrizes(matriz1, matriz2));

// 2) Transposição de Matriz 3x3
function transposta(m) {
  let resultado = [];
  for (let i = 0; i < m.length; i++) {
    resultado[i] = [];
    for (let j = 0; j < m[i].length; j++) {
      resultado[i][j] = m[j][i];
    }
  }
  return resultado;
}

let matrizT = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];

console.log("2) Transposta:");
console.log(transposta(matrizT));

// 3) Multiplicação de Matrizes 2x2
function multiplicarMatrizes(m1, m2) {
  let resultado = [];
  for (let i = 0; i < 2; i++) {
    resultado[i] = [];
    for (let j = 0; j < 2; j++) {
      resultado[i][j] = m1[i][0] * m2[0][j] + m1[i][1] * m2[1][j];
    }
  }
  return resultado;
}

let a = [
  [1,2],
  [3,4]
];

let b = [
  [2,0],
  [1,2]
];

console.log("3) Multiplicação 2x2:");
console.log(multiplicarMatrizes(a, b));

// 4) Jogo da Velha (matriz 3x3)
let tabuleiro = [
  ["","",""],
  ["","",""],
  ["","",""]
];

function jogar(linha, coluna, jogador) {
  if (tabuleiro[linha][coluna] === "") {
    tabuleiro[linha][coluna] = jogador;
  }
}

function verificarVencedor() {
  for (let i = 0; i < 3; i++) {
    if (tabuleiro[i][0] !== "" && tabuleiro[i][0] === tabuleiro[i][1] && tabuleiro[i][1] === tabuleiro[i][2]) {
      return tabuleiro[i][0];
    }
    if (tabuleiro[0][i] !== "" && tabuleiro[0][i] === tabuleiro[1][i] && tabuleiro[1][i] === tabuleiro[2][i]) {
      return tabuleiro[0][i];
    }
  }
  if (tabuleiro[0][0] !== "" && tabuleiro[0][0] === tabuleiro[1][1] && tabuleiro[1][1] === tabuleiro[2][2]) {
    return tabuleiro[0][0];
  }
  if (tabuleiro[0][2] !== "" && tabuleiro[0][2] === tabuleiro[1][1] && tabuleiro[1][1] === tabuleiro[2][0]) {
    return tabuleiro[0][2];
  }
  return null;
}

// exemplo de jogadas
jogar(0,0,"X");
jogar(1,1,"O");
jogar(0,1,"X");
jogar(2,2,"O");
jogar(0,2,"X");

console.log("4) Tabuleiro:");
console.log(tabuleiro);
console.log("Vencedor:", verificarVencedor());

// 5) Busca em Matriz: retorna [linha, coluna] ou null
function buscar(matriz, numero) {
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] === numero) {
        return [i, j];
      }
    }
  }
  return null;
}

let matrizBusca = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];

console.log("5) Busca em Matriz:");
console.log(buscar(matrizBusca, 5));
console.log(buscar(matrizBusca, 10));

// ==================== AULA 11 ====================

// Sistema de Reservas de Hotel
class Hotel {
  constructor(nome, cidade, quartosDisponiveis) {
    this.nome = nome;
    this.cidade = cidade;
    this.quartosDisponiveis = quartosDisponiveis;
  }

  reservarQuarto() {
    if (this.quartosDisponiveis > 0) {
      this.quartosDisponiveis--;
      console.log("Reserva feita. Quartos restantes:", this.quartosDisponiveis);
    } else {
      console.log("Sem quartos disponíveis.");
    }
  }

  cancelarReserva() {
    this.quartosDisponiveis++;
    console.log("Reserva cancelada. Quartos disponíveis:", this.quartosDisponiveis);
  }
}

class Cliente {
  constructor(nome, cpf) {
    this.nome = nome;
    this.cpf = cpf;
    this.historicoReservas = [];
  }

  fazerReserva(hotel) {
    hotel.reservarQuarto();
    this.historicoReservas.push(hotel.nome);
  }

  cancelarReserva(hotel) {
    hotel.cancelarReserva();
  }
}

let hotel1 = new Hotel("Hotel Central", "Rio", 2);
let cliente1 = new Cliente("João", "123456789");

console.log("Aula 11 - Sistema de Reservas de Hotel:");
cliente1.fazerReserva(hotel1);
cliente1.fazerReserva(hotel1);
cliente1.fazerReserva(hotel1);
cliente1.cancelarReserva(hotel1);
console.log("Histórico de Reservas:", cliente1.historicoReservas);
