import { gameField } from './selectors.js';
import { fightSession } from './data.js';
import { fillGameStepText, fillGameEventText } from './fillGameStatus.js';
import { disableButton } from './buttonsActions.js';

class Actions {
  fight(defensive) {
    defensive.healthy -= this.strength;
    if (defensive.healthy <= 0) {
      this.setWinner(this, defensive);
      return;
    }
    this.renderStatus(this.strength, defensive.healthy, defensive.unitType);
  }
  renderStatus(strengthOfHit, restOfHealthy, defensiveType) {
    const defensiveHealthyEl = gameField.querySelector(
      `.card.${defensiveType} .property.healthy strong`
    );

    fillGameEventText('message consequence of hit', strengthOfHit);
    defensiveHealthyEl.textContent = `${restOfHealthy} HP`;
    this.changeQueue();
  }

  updateHealthy(unitType, restOfHealthy, effect) {
    const defensiveHealthyEl = gameField.querySelector(
      `.card.${unitType} .property.healthy strong`
    );

    fillGameEventText('message about usage remedy', effect);
    defensiveHealthyEl.textContent = `${restOfHealthy} HP`;
  }

  changeQueue() {
    const currentFighterNow = fightSession.currentFighter;
    const defensiveNow = fightSession.defensive;

    fightSession.currentFighter = defensiveNow;
    fightSession.defensive = currentFighterNow;

    fillGameStepText('message queue hit');
  }

  setWinner(winner, loser) {
    const looserEl = gameField.querySelector(`.card.${loser.unitType}`);
    const fightBtn = document.querySelector('.game .manage-game-box .action.fight');
    const remediesSelect = document.querySelector('.game .manage-game-box .remedies-select');

    fightSession.winner = winner;

    fillGameStepText('announce winner');
    fillGameEventText('');
    disableButton(fightBtn);
    disableButton(remediesSelect);
    looserEl.style.display = 'none';
  }
}

export default Actions;
