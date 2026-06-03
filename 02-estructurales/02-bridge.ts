/**
 * ! Patrón Bridge
 * Este patrón nos permite desacoplar una abstracción de su implementación,
 * de tal forma que ambas puedan variar independientemente.
 *
 * * Es útil cuando se tienen múltiples implementaciones de una abstracción
 * * Se puede utilizar para separar la lógica de negocio de la lógica de presentación
 * * Se puede utilizar para separar la lógica de la interfaz de usuario también.
 *
 * https://refactoring.guru/es/design-patterns/bridge
 */

import { COLORS } from "../helpers/colors.ts";


interface Ability {
    use(): void;
}

class SwordAttack implements Ability{
    use(): void {
      console.log('%cAtaca con una espada', COLORS.black)
    }
}

class AxeAtack implements Ability{
    use(): void {
      console.log('%cAtaca con una HACHA', COLORS.brown)
    }
}

class MagicSpell implements Ability{
    use(): void {
      console.log('%cLanza un hechizo', COLORS.green)
    }
}

abstract class Character {
    //solo va a poder der utilizado en el metodo y en las clases que lo extienden como es este caso
    protected ability: Ability;

    constructor( ability: Ability){
        this.ability = ability
    }
    
    setAbilty(ability: Ability){
        this.ability = ability;
    }
    //Este metodo se definira en la clase que lo use
    abstract performAbility():void;
}

class Warrior extends Character {
    override performAbility(): void {
      console.log('el guerrero esta listo');
      this.ability.use();
    }
}


class Mage extends Character {
    override performAbility(): void {
      console.log('el mago esta con su magia');
      this.ability.use();
    }
}

function main(){
    const warrior = new Warrior( new SwordAttack() );
    warrior.performAbility();

    warrior.setAbilty(new AxeAtack());
    warrior.performAbility();

    const mage = new Mage(new MagicSpell());
    mage.performAbility();
}

main()