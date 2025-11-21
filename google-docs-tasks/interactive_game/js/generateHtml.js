import { gameField } from './selectors.js';

export function appendGameField(player) {
  const html = `
                    <div class="game-status-box">
                      
                      <p class="game-step">
                        Game step:
                        <span class="game-step-text">Waiting start of game...</span>
                      </p>
                      <p class="game-action">
                        Event:
                        <span class="game-event-text"></span>
                      </p>
                    </div>
                    <div class="players-box">
                      <div class="card player">
                        <h4 class="property name">Name: <strong>${player.name}</strong></h4>
                        <p class="property healthy">Healthy: <strong>${
                          player.healthy
                        } HP</strong></p>
                        <p class="property strength">Strength: <strong>${
                          player.strength
                        } N</strong></p>
                      </div>
                    </div>
                    <div class="manage-game-box">
                        <button class="action fight">Fight!</button>
                        <select name="remedies" id="remedies-select" class="remedies-select">
                          <option value="">--Select remedy!--</option>
                          ${player.remedies.reduce((acc, remedy) => {
                            return (acc += `<option value="${remedy.name}">${remedy.name}</option>`);
                          }, ``)}
                        </select>
                    </div>
                `;

  gameField.insertAdjacentHTML('beforeend', html);
}

export function appendMonster(monster) {
  const playerBox = document.querySelector('.game .game-field .players-box');
  const html = `<div class="card monster">
                  <h4 class="property name">Monster: <strong>${monster.name}</strong></h4>
                  <p class="property healthy">Healthy: <strong>${monster.healthy} HP</strong></p>
                  <p class="property strength">Strength: <strong>${monster.strength} N</strong></p>
                  
                </div>`;

  playerBox.insertAdjacentHTML('beforeend', html);
}
