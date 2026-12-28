---
title: Qué se hereda y qué no
minutes: 18
---

Un gerente tiene nombre, sueldo base y bono, los tres. Eso no significa que el código de `Gerente` pueda usar los tres directamente, ni que reciba los constructores de `Empleado`.

## Lo privado está, pero no se ve

Los atributos `private` existen dentro de cada objeto de la subclase, pero solo se pueden nombrar en la clase que los declaró:

```java run error
class Medidor {
    private int total;

    public void sumar(int cantidad) {
        total += cantidad;
    }

    public int getTotal() {
        return total;
    }
}

class MedidorDoble extends Medidor {
    @Override
    public void sumar(int cantidad) {
        total += 2 * cantidad;
    }
}

public class Main {
    public static void main(String[] args) {
        MedidorDoble m = new MedidorDoble();
        m.sumar(5);
        System.out.println(m.getTotal());
    }
}
```

El error dice que `total` tiene acceso privado en `Medidor`. La salida es pedírselo a la superclase, con los métodos que ella ofrece: `super.sumar(2 * cantidad)` funciona, y si mañana `Medidor` agrega una revisión en `sumar`, la subclase también la respeta.

```pip
idea: Lo privado de la superclase está dentro del objeto, pero desde la subclase solo se llega a él con los métodos que ella ofrece.
```

## protected

Entre `private` y `public` hay un punto medio. Un miembro `protected` lo ven la clase, sus subclases y las clases de su mismo paquete:

| Quién quiere usarlo | `private` | `protected` | `public` |
| --- | --- | --- | --- |
| La misma clase | sí | sí | sí |
| Una subclase | no | sí | sí |
| Otra clase, de otro paquete | no | no | sí |

En los diagramas se marca con `#`. Sirve para lo que es de la familia: un método que las subclases necesitan y que nadie más debería llamar, o un atributo que todas modifican. Úsalo con cuidado, porque cualquier subclase puede dejar un atributo `protected` en un estado inválido. Lo más seguro sigue siendo `private` con métodos.

## Los constructores no se heredan

Aunque `Empleado` tenga un constructor de dos parámetros, `new Gerente("Ana", 1500000)` no compila si `Gerente` no escribe uno así. Cada clase declara los suyos, y el de la subclase tiene que empezar construyendo la parte heredada:

- Con `super(...)` eliges el constructor de la superclase y le pasas lo que necesita. Va en la primera línea.
- Si no lo escribes, Java agrega `super();` por ti, sin argumentos. Cuando la superclase no tiene un constructor vacío, eso no existe y el programa no compila.

El mensaje `constructor Empleado in class Empleado cannot be applied to given types` apunta al constructor de la **subclase**, que es donde falta el `super(...)`.

```pip
idea: El constructor de la subclase empieza con super(...) y le pasa lo que su superclase necesita.
question: Barco solo tiene el constructor Barco(String nombre). ¿Con qué empieza el de Velero?
options:
  - this.nombre = nombre;
  - super(nombre);
  - Con nada, Java lo agrega
answer: 1
explain: Barco arma su parte, y para eso necesita el nombre.
```

## De arriba hacia abajo

Como cada constructor llama primero al de su superclase, un objeto se arma empezando por la clase más general:

```java run
class Mueble {
    public Mueble(String madera) {
        System.out.println("Mueble de " + madera);
    }
}

class Silla extends Mueble {
    public Silla() {
        super("pino");
        System.out.println("Silla con respaldo");
    }
}

class SillaPlegable extends Silla {
    private int peso;

    public SillaPlegable(int peso) {
        this.peso = peso;
        System.out.println("Plegable, " + this.peso + " kg");
    }
}

public class Main {
    public static void main(String[] args) {
        new SillaPlegable(3);
    }
}
```

```output
Mueble de pino
Silla con respaldo
Plegable, 3 kg
```

`SillaPlegable` no escribe `super(...)`, y Java lo agrega: `Silla` tiene un constructor vacío, así que funciona. Cuando se ejecuta el cuerpo de cada constructor, todo lo que está más arriba ya quedó listo.

## Todo objeto es un Object

Toda clase que no dice `extends` hereda de `Object`, la raíz de todas las clases de Java. `Mueble` también tiene superclase, y su constructor también llama a un `super()`.

De ahí vienen `toString`, `equals` y `hashCode`, que todo objeto tiene. Por eso escribías `@Override` sobre `toString`: lo estabas sobrescribiendo. Y por eso una colección que guarda `Object` acepta cualquier cosa: todo lo que creas en Java es, al final, un `Object`.

```quiz
question: Una subclase tiene un constructor sin super(...). La superclase solo tiene el constructor Empleado(String nombre, int sueldo). ¿Qué pasa?
options:
  - Java llama a super() sin argumentos, que no existe, y el programa no compila
  - Los atributos heredados quedan en null y 0
  - Java copia el constructor de la superclase
  - Compila, pero el programa se detiene al crear el objeto
answer: 0
explain: Si no escribes super(...), Java intenta llamar a super() sin argumentos. Como Empleado no tiene un constructor vacío, javac rechaza el programa.
```

```quiz
question: Termo extiende a Botella, y Botella tiene private int capacidad y public int getCapacidad(). ¿Cómo lee Termo la capacidad?
options:
  - Con capacidad, porque la heredó
  - Con super.capacidad
  - Con getCapacidad()
  - No puede de ninguna forma
answer: 2
explain: El atributo existe en cada termo, pero es privado de Botella y no se puede nombrar, tampoco con super. El método público sí se hereda y se llama como si fuera propio.
```
