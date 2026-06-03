/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 *
 */

import { COLORS } from "../helpers/colors.ts";

interface Hamburger {
    prepare(): void;
}

class ChickenHamburger implements Hamburger {
  prepare(): void {
    console.log('Preparando hamburguesa de pollo...', COLORS.yellow);
  }
}
class BeefHamburger implements Hamburger {
  prepare(): void {
    console.log('Preparando hamburguesa de carne...', COLORS.brown);
  }
}
class BeanHamburger implements Hamburger {
  prepare(): void {
    console.log('Preparando hamburguesa de frijoles...', COLORS.purple);
  }
}

abstract class Restaurant {
    protected abstract createHamburguer(): Hamburger;

    orderHamburger(): void {
        const hamburger = this.createHamburguer();
        hamburger.prepare();
    }
}

//Diferencia entre extender e implementar, en este caso queremos extender la clase Restaurant lo que da por hecho que tenemos el metodo orderHamburger() 
// solo tenemos que implementar el metodo abstracto createHamburguer() el orderHamburger() ya lo tenemos implementado en la clase Restaurant, 
// si hubieramos implementado una interfaz entonces tendriamos que implementar ambos metodos, el createHamburguer() y el orderHamburger() en cada clase concreta.
class ChickenRestaurant extends Restaurant {

    override createHamburguer(): Hamburger {
      return new ChickenHamburger();
    }
    
}
class BeefRestaurant extends Restaurant {

    override createHamburguer(): Hamburger {
      return new BeefHamburger();
    }
    
}
class BeanRestaurant extends Restaurant {

    override createHamburguer(): Hamburger {
      return new BeanHamburger();
    }
    
}

function main() {
    let restaurant: Restaurant;

    const burguerType = prompt('¿Qué tipo de hamburguesa deseas? (pollo/carne/frijol)');

    switch (burguerType) {
        case 'pollo':
            restaurant = new ChickenRestaurant();
            break;
        case 'carne':
            restaurant = new BeefRestaurant();
            break;
        case 'frijol':
            restaurant = new BeanRestaurant();
            break;

        default:
            throw new Error('Tipo de hamburguesa no válido');
    }

    restaurant.orderHamburger();
}

main();
