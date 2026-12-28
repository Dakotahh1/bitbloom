---
title: instanceof y casting
minutes: 15
---

Con `Empleado e = new Gerente(...)`, solo puedes llamar a los métodos que existen en `Empleado`. Si `Gerente` tiene un `getBono()`, `e.getBono()` no compila: el objeto sabe hacerlo, pero el compilador solo ve la variable, y ahí podría haber un empleado cualquiera.

Para usar lo propio de una subclase se necesitan dos pasos: preguntar qué es el objeto y decírselo al compilador.

## Preguntar: instanceof

`e instanceof Gerente` es `true` si el objeto es un gerente. Todo objeto es instancia de su clase y también de todas las que están sobre ella:

```java run
class Empleado {
}

class Gerente extends Empleado {
}

class Practicante extends Empleado {
}

public class Main {
    static String queEs(Object o) {
        return (o instanceof Object) + " " + (o instanceof Empleado) + " " + (o instanceof Gerente);
    }

    public static void main(String[] args) {
        System.out.println(queEs(new Gerente()));
        System.out.println(queEs(new Practicante()));
        System.out.println(queEs("un texto"));
        System.out.println(queEs(null));
    }
}
```

```output
true true true
true true false
true false false
false false false
```

`null` no es instancia de nada, así que `instanceof` también protege de llamar a un método sobre `null`.

## Decírselo al compilador: casting

`(Gerente) e` se lee «trata a `e` como un gerente». Es la misma conversión que hacías al sacar objetos de una colección de `Object`:

```java run
class Empleado {
    public int sueldo() {
        return 900000;
    }
}

class Gerente extends Empleado {
    public int getBono() {
        return 400000;
    }
}

public class Main {
    public static void main(String[] args) {
        Empleado[] equipo = {new Empleado(), new Gerente()};
        for (Empleado e : equipo) {
            if (e instanceof Gerente) {
                Gerente g = (Gerente) e;
                System.out.println("Gerente con bono " + g.getBono());
            } else {
                System.out.println("Empleado");
            }
        }
    }
}
```

```output
Empleado
Gerente con bono 400000
```

El casting **no transforma el objeto**. `g` y `e` apuntan al mismo gerente de siempre, y lo único que cambia es qué métodos deja llamar el compilador. En una sola línea se escribe con doble paréntesis: `((Gerente) e).getBono()`.

Desde Java 16 los dos pasos se pueden juntar. `if (e instanceof Gerente g)` pregunta y, si la respuesta es sí, deja el objeto en `g` con el tipo `Gerente`. Las dos formas hacen lo mismo.

```pip
idea: "Primero pregunta con instanceof y después haz el cast. El objeto no cambia: cambia lo que el compilador te deja llamar."
question: Ejecutas Gerente g = (Gerente) e;. ¿Cuántos objetos hay ahora?
options:
  - Uno más que antes
  - Los mismos que antes
  - Depende de la clase
answer: 1
explain: El cast no crea ni transforma nada. Las dos variables apuntan al mismo.
```

## Si te equivocas de clase

El compilador acepta el casting si *podría* ser cierto, y confía en ti. Si al ejecutar el objeto no era de esa clase, el programa se detiene con un `ClassCastException`:

```java run error
class Empleado {
}

class Gerente extends Empleado {
}

class Practicante extends Empleado {
}

public class Main {
    public static void main(String[] args) {
        Empleado e = new Practicante();
        Gerente g = (Gerente) e;
        System.out.println(g);
    }
}
```

Hacia arriba nunca hace falta: `Empleado e = new Gerente()` funciona sin casting, porque un gerente siempre es un empleado.

## Cuándo no usarlo

Una cadena de `instanceof` que decide qué calcular suele esconder un método que falta:

```java
if (e instanceof Gerente) {
    total += 1900000;
} else if (e instanceof Practicante) {
    total += 300000;
}
```

Cada clase nueva obliga a volver aquí a agregar un caso. Con un `sueldo()` que cada subclase sobrescribe, la línea es `total += e.sueldo()` para siempre. Deja `instanceof` para lo que de verdad pertenece a una sola clase, y para cuando recibes un `Object` y no sabes qué trae.

```pip
idea: Si preguntas qué es cada objeto para decidir qué calcular, seguramente falta un método que cada clase sobrescriba.
```

```quiz
question: "¿Qué pasa con Empleado e = new Gerente(); Practicante p = (Practicante) e;?"
options:
  - No compila
  - Compila, y se detiene al ejecutar con un ClassCastException
  - Convierte al gerente en practicante
  - p queda en null
answer: 1
explain: Una variable Empleado podría apuntar a un Practicante, así que el compilador lo acepta. Al ejecutar, el objeto es un Gerente, y el casting no cambia objetos.
```

```quiz
question: Object o = "hola"; ¿Cuál de estas líneas compila?
options:
  - int n = o.length();
  - int n = ((String) o).length();
  - String s = o;
  - int n = (String) o.length();
answer: 1
explain: La variable es Object, que no tiene length. Hay que convertir primero y llamar después, y por eso el casting va entre paréntesis. En la última, el punto se aplica antes que el casting.
```
