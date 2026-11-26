export default class Team {
  constructor(characters = []) {
    this.members = new Set(characters);
  }

  *[Symbol.iterator]() {
    for (const character of this.members) {
      // После yield обход продолжится со следующего участника.
      yield character;
    }
  }
}
