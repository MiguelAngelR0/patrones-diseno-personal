/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 *
 * https://refactoring.guru/es/design-patterns/singleton
 */

class DragonBalls {
    // Va a ser el unico lugar donde realmente va aestar creado la inicializacion de esta clase
    //normalmente usamos el static ya que podemos tener acceso a el sin inicializar la clase
    private static instance: DragonBalls;
    private ballsCollected: number;
    // Ya que no queremos que se inicialice en otra parte fuera de esta clase haciendo un dragonball = new DragonBalls()
    private constructor(){
        this.ballsCollected = 0;
    }

    public static getInstance(): DragonBalls {
        //Preguntamos si esta inicializado, si no lo instanciamos
        if(!DragonBalls.instance){
            DragonBalls.instance = new DragonBalls();
            console.log("%c¡Se ha creado la instancia de DragonBalls!", "color: green");
        }

        return DragonBalls.instance;
    }

    collectBall(): void {
        if(this.ballsCollected < 7){
            this.ballsCollected++;
            console.log(`Has recolectado una bola del dragón. Total: ${this.ballsCollected}`);
            return;
        } else {
            console.log("¡Ya tienes las 7 bolas del dragón!");
        }
    }

    summonShenlong(){
        if( this.ballsCollected === 7){
            console.log("%c¡Shenlong ha sido invocado! Pide tu deseo.", "color: purple");
            this.ballsCollected = 0;
            return
        }

        console.log(`\nAún te faltan ${7 - this.ballsCollected} bolas del dragón para invocar a Shenlong.`);

    }
}

function main() {
    //como getInstance es estatico, puedo usarlo sin necesidad de inicializar la clase
    const gokuDragonBalls = DragonBalls.getInstance();

    gokuDragonBalls.collectBall();
    gokuDragonBalls.collectBall();
    gokuDragonBalls.collectBall();

    gokuDragonBalls.summonShenlong();

    const vegetaDragonBalls = DragonBalls.getInstance();

    vegetaDragonBalls.collectBall();
    vegetaDragonBalls.collectBall();
    vegetaDragonBalls.collectBall();
    vegetaDragonBalls.collectBall();
    
    gokuDragonBalls.summonShenlong();

    vegetaDragonBalls.collectBall();

    vegetaDragonBalls.summonShenlong();
    
}

main()