'use strict';
// reinforced learning
// Selecting elememts
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

let score0El = document.querySelector('#score--0');
let score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let scores = [0, 0];
let currentScore = 0;
let totalScore = 0;
let activePlayer = 0;
let playing = true;
const winningScore = 20;

//starting conditions
const startCondtions = function () {
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
  diceEl.classList.add('hidden');
};
startCondtions();

// Switching player function
const switchPlayer = function () {
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// Rolling dice functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    // 1. Generate a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2.Display the dice roll
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    // 3. Check for a rolled one :
    if (dice !== 1) {
      // Add dice to current score
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      // switch to the next player

      document.getElementById(`current--${activePlayer}`).textContent = 0;
      currentScore = 0;
      activePlayer = activePlayer === 0 ? 1 : 0;
      switchPlayer();
    }
  }
});

// Reset game
btnHold.addEventListener('click', function () {
  if (playing) {
    //  1.Add currnt score to score of active player
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    // 2.Check if player's sxore os >=100
    // If score >=100 active player wins
    if (scores[activePlayer] >= winningScore) {
      // finish the game
      playing = false;
      // document.getElementById(`name--${activePlayer}`).textContent = `Player ${
      //   activePlayer + 1
      // } wins`;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      diceEl.classList.add('hidden');
    } else {
      // Switching player
      document.getElementById(`current--${activePlayer}`).textContent = 0;
      currentScore = 0;
      activePlayer = activePlayer === 0 ? 1 : 0;
      switchPlayer();
    }
  }
});

const resetGame = function () {
  startCondtions();
  playing = true;
  scores = [0, 0];
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--winner');

  document.querySelector(`.player--${activePlayer}`).classList.add('player');

  scores[activePlayer] = 0;
  currentScore = 0;

  if (scores[0] >= winningScore) player1El.classList.add('player--active');
  else player1El.classList.add('player--active');
  activePlayer = 0;

  // console.log(playing);
};
btnNew.addEventListener('click', resetGame);
