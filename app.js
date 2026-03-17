const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
const choices = ['rock', 'paper', 'scissors'];
let scores = { player: 0, cpu: 0, draws: 0 };

function play(playerChoice) {
  const cpuChoice = choices[Math.floor(Math.random() * 3)];
  const playerHand = document.getElementById('playerHand');
  const cpuHand = document.getElementById('cpuHand');

  playerHand.classList.add('shaking');
  cpuHand.classList.add('shaking');
  setTimeout(() => { playerHand.classList.remove('shaking'); cpuHand.classList.remove('shaking'); }, 400);

  playerHand.textContent = emojis[playerChoice];
  cpuHand.textContent = emojis[cpuChoice];

  const result = getResult(playerChoice, cpuChoice);
  const resultEl = document.getElementById('resultText');

  if (result === 'win') {
    scores.player++;
    resultEl.textContent = `You win! ${emojis[playerChoice]} beats ${emojis[cpuChoice]}`;
    resultEl.style.color = '#68d391';
  } else if (result === 'lose') {
    scores.cpu++;
    resultEl.textContent = `You lose! ${emojis[cpuChoice]} beats ${emojis[playerChoice]}`;
    resultEl.style.color = '#fc8181';
  } else {
    scores.draws++;
    resultEl.textContent = `Draw! You both chose ${emojis[playerChoice]}`;
    resultEl.style.color = '#f6ad55';
  }

  document.getElementById('playerScore').textContent = scores.player;
  document.getElementById('cpuScore').textContent = scores.cpu;
  document.getElementById('drawScore').textContent = scores.draws;
}

function getResult(player, cpu) {
  if (player === cpu) return 'draw';
  if ((player === 'rock' && cpu === 'scissors') ||
      (player === 'paper' && cpu === 'rock') ||
      (player === 'scissors' && cpu === 'paper')) return 'win';
  return 'lose';
}

function resetGame() {
  scores = { player: 0, cpu: 0, draws: 0 };
  document.getElementById('playerScore').textContent = 0;
  document.getElementById('cpuScore').textContent = 0;
  document.getElementById('drawScore').textContent = 0;
  document.getElementById('playerHand').textContent = '🤜';
  document.getElementById('cpuHand').textContent = '🤛';
  document.getElementById('resultText').textContent = 'Choose your move!';
  document.getElementById('resultText').style.color = 'white';
}
