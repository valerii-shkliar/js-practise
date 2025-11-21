import Actions from './Actions.js';

class Player extends Actions {
  static DEFAULT_HEALTHY = 100;
  static DEFAULT_STRENGTH = 20;
  static DEFAULT_REMEDIES = [
    { name: 'antibiotic', type: 'medical', effect: 6 },
    { name: 'plantain', type: 'medical', effect: 3 },
    { name: 'elixir', type: 'medical', effect: 8 },
  ];
  unitType = 'player';

  constructor(name) {
    super();

    this.name = name;
    this.healthy = Player.DEFAULT_HEALTHY;
    this.strength = Player.DEFAULT_STRENGTH;
    this.remedies = Player.DEFAULT_REMEDIES;
  }
}

export default Player;
