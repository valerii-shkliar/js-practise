import {
  createPlayerForm,
  createPlayerBtn,
  game,
  startGameBtn,
  buttons,
  gameField,
} from './selectors.js';
import { fightSession, monsters, players } from './data.js';
import { disableButton, activeButton } from './buttonsActions.js';
import { appendGameField, appendMonster } from './generateHtml.js';
import { fillGameStepText } from './fillGameStatus.js';
import Player from './Player.js';
import Monster from './Monster.js';

createPlayerForm.addEventListener('submit', onCreatePlayerFormSubmit);
game.addEventListener('click', onGameClick);
game.addEventListener('change', onGameChange);

function onCreatePlayerFormSubmit(e) {
  e.preventDefault();

  const playerName = e.target.playerName.value;
  if (playerName === '') {
    console.log('Input player`s name!');
    return;
  }

  createPlayer(playerName);
  e.target.reset();
}

function onGameClick(e) {
  const target = e.target;

  if (target.classList.contains('action') && target.classList.contains('fight')) {
    runFight();
  }
  if (target.classList.contains('startGameBtn')) {
    createMonster();
    startSessionGame();
    disableButton(startGameBtn);
  }
  if (target.classList.contains('resetGameBtn')) {
    resetGame();
  }
}

function onGameChange(e) {
  const target = e.target;

  if (target.classList.contains('remedies-select')) {
    const player = fightSession.fighters.player;
    const optedRemedy = fightSession.fighters.player.remedies.find(
      (remedy) => remedy.name === target.value
    );

    player.healthy += optedRemedy.effect;

    player.updateHealthy.call(player, player.unitType, player.healthy, optedRemedy.effect);
  }
}

function createPlayer(name) {
  const player = new Player(name);

  disableButton(createPlayerBtn);
  activeButton(startGameBtn);

  fightSession.fighters.player = player;
  players.push(player);
  appendGameField(player);
}

function createMonster() {
  const monster = new Monster();

  fightSession.fighters.monster = monster;
  monsters.push(monster);
  appendMonster(monster);
}

function startSessionGame() {
  whoFirstFight();

  fillGameStepText('message queue hit');
}

function whoFirstFight() {
  const contestants = Object.keys(fightSession.fighters);
  const randomIndex = Math.round(Math.random() * 1);
  const randomFighterName = contestants[randomIndex];
  const randomDefensiveName = contestants[1 - randomIndex];

  fightSession.currentFighter = fightSession.fighters[randomFighterName];
  fightSession.defensive = fightSession.fighters[randomDefensiveName];
}

function runFight() {
  fightSession.currentFighter.fight(fightSession.defensive);
}

function resetGame() {
  buttons.forEach((button) => activeButton(button));

  clearFightSession(fightSession);
}

function clearFightSession() {
  gameField.innerHTML = '';

  fightSession = {
    fighters: {
      player: null,
      monster: null,
    },
    currentFighter: null,
    defensive: null,
    winner: null,
  };
}
