import Actions from './Actions.js';

class Monster extends Actions {
  static NAMES_LIST = ['Orc', 'Witch', 'Snake', 'Goblin'];
  static HEALTHY_RANGE = { from: 50, to: 100 };
  static STRENGTH_RANGE = { from: 10, to: 30 };

  unitType = 'monster';

  constructor() {
    super();
    this.name = optRandomType(Monster.NAMES_LIST);
    this.healthy = optRandomNumber(Monster.HEALTHY_RANGE);
    this.strength = optRandomNumber(Monster.STRENGTH_RANGE);

    function optRandomNumber(range) {
      return Math.floor(Math.random() * (range.to - range.from) + range.from);
    }
    function optRandomType(list) {
      const randomIndex = Math.floor(Math.random() * list.length);

      return list[randomIndex];
    }
  }
}

export default Monster;
