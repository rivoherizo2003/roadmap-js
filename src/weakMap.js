var SuperHero;

{
  let superPowerPrivate = new WeakMap();
  let counterLife = 0;

  SuperHero = function () {
    this.name = "Iron man";
    superPowerPrivate.set(this, {
      lifeBonus: ++counterLife,
    });
  };

  SuperHero.prototype.showPublic = function () {
    return counterLife;
  };

  SuperHero.prototype.showPrivate = function () {
    return superPowerPrivate.get(this).lifeBonus;
  };
}

export function weakMapRun() {
  console.log("==== Super hero =====");
  console.log(typeof superPowerPrivate);

  var superHero = new SuperHero();
  console.log("Super hero = " + superHero);
  console.log("Undefined counterLife =" + superHero.counterLife);
  console.log("Counter life = " + superHero.showPublic());
  console.log("Life bonus = " + superHero.showPrivate());
  console.log("==== End super hero ====");
}
