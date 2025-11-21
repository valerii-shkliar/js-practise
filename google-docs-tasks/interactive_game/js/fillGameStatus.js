import { fightSession } from './data.js';

export function fillGameStepText(message) {
  let html = '';
  const gameStepText = document.querySelector('.game .game-status-box .game-step .game-step-text');
  const fighter = fightSession.currentFighter.name;
  const defensive = fightSession.defensive.name;

  if (message === 'message queue hit') {
    html = `<strong>${fighter}</strong> is striking hit to <strong>${defensive}</strong> ...`;
  }

  if (message === 'announce winner') {
    html = `<strong>${fightSession.winner.name}</strong> winner !!!`;
  }

  gameStepText.innerHTML = html;
}

export function fillGameEventText(message, strengthOfHit) {
  let html = '';
  const gameEventText = document.querySelector(
    '.game .game-status-box .game-action .game-event-text'
  );
  const fighter = fightSession.currentFighter.name;
  const defensive = fightSession.defensive.name;

  if (message === 'message consequence of hit') {
    html = `<strong>${fighter}</strong> has hit <strong>${defensive}</strong> via strength ${strengthOfHit}N !`;
  }
  if (message === 'message about usage remedy') {
    html = `<strong>${fightSession.fighters.player.name}</strong> has raised healthy on <strong>+ ${strengthOfHit}HP</strong>.`;
  }

  gameEventText.innerHTML = html;
}
