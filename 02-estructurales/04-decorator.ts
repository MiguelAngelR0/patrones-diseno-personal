/**
 * ! Patrón decorador
 * Es un patrón de diseño estructural que permite añadir
 * funcionalidades a objetos, colocando estos objetos dentro de
 * objetos encapsuladores especiales que contienen estas funcionalidades.
 *
 * No confundirlo con los decoradores de TypeScript que son anotaciones.
 *
 * * Es útil cuando necesitas añadir funcionalidades a objetos
 *  * de manera dinámica y flexible.
 *
 * https://refactoring.guru/es/design-patterns/decorator
 */
interface Notification {
    
    send(message:string):void;
     
}

class BasicNotification implements Notification{
    send(message: string): void {
      console.log(`Enviando notificacion normal: ${message}`);
    }
}
//Clase decoradora
//Se hace abstract porque queremos que no se creen instancias de esta clase, solo que se use para extenderla
abstract class NotificationDecorator implements Notification {

    protected notification: Notification;

    constructor(notification: Notification){
        this.notification = notification;
    }

  send(message: string): void {
    this.notification.send(message);
  }

}
// Creamos distintos decoradores para extender la funcionalidad
class EmailDecorator extends NotificationDecorator{

  private sendEmail(message: string) {
    console.log(`Enviando Notificacion por correo ${message}`);
  }

  override send(message: string): void {
    super.send(message); 
    this.sendEmail(message);
  }
}

class SMSDecorator extends NotificationDecorator{

  private sendSMS(message: string) {
    console.log(`Enviando Notificacion por SMS ${message}`);
  }

  override send(message: string): void {
    super.send(message); 
    this.sendSMS(message);
  }
}

function main(){
  // ponemos qeu sea de tipo :Notification ya que la idea es expandir la notificacion y que no infiera el tipo basicNotification
  let notificacion: Notification = new BasicNotification();

  notificacion = new EmailDecorator(notificacion);
  notificacion = new SMSDecorator(notificacion);
  
  notificacion.send('Alerta de sistema');
}

main();