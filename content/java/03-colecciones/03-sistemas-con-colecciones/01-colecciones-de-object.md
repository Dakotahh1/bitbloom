---
title: Colecciones de Object
minutes: 20
---

Hasta ahora escribías `ArrayList<Planta>` y Java sabía qué había en la lista. Muchos problemas parten de otra manera: te dan una colección ya hecha, con sus métodos descritos, y guarda **cualquier cosa**. En este tema vas a trabajar así, que es también la forma típica de una cátedra.

## Todo es un Object

`Object` es la clase de la que vienen todas las demás. Una variable de tipo `Object` puede apuntar a un texto, a una `Planta` o a lo que sea, y por eso una colección que guarda `Object` sirve para todo.

La primera que vas a usar se llama `Bolsa`. No necesitas saber cómo está hecha por dentro, solo qué hace cada método:

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

> [!NOTE]
> `Bolsa` y las otras colecciones de este tema no son de Java: vienen con la app. Puedes usarlas en cualquier programa sin importarlas ni escribirlas.

## El cast de vuelta

Al meter una `Planta` no hay que hacer nada. Al sacarla, el método promete un `Object`, y un `Object` no tiene `getNombre()`. Hay que decirle a Java qué es, con un **cast**:

```java run
class Planta {
    private String nombre;
    private int altura;

    public Planta(String nombre, int altura) {
        this.nombre = nombre;
        this.altura = altura;
    }

    public String getNombre() {
        return nombre;
    }

    public int getAltura() {
        return altura;
    }
}

public class Main {
    public static void main(String[] args) {
        Bolsa plantas = new Bolsa();
        plantas.meter(new Planta("Helecho", 40));
        plantas.meter(new Planta("Cactus", 12));
        plantas.meter(new Planta("Monstera", 85));

        for (int i = 0; i < plantas.cuantos(); i++) {
            Planta p = (Planta) plantas.ver(i);
            System.out.println(p.getNombre() + " mide " + p.getAltura());
        }
    }
}
```

```output
Helecho mide 40
Cactus mide 12
Monstera mide 85
```

El cast no transforma el objeto: siempre fue una `Planta`. Solo cambia lo que Java te deja hacer con él. Guárdalo en una variable en la primera línea del ciclo y después olvídate del `Object`.

```pip
idea: Una colección de `Object` te entrega un `Object`. Haz el cast apenas lo sacas, guárdalo en una variable y sigue con ella.
question: ¿Qué hace (Planta) plantas.ver(0)?
options:
  - Transforma el objeto en una Planta
  - Le dice a Java que ya es una Planta
  - Crea una Planta nueva
answer: 1
explain: El objeto no cambia. Cambia lo que Java te deja pedirle.
```

Si llamas al método sin guardar la variable, los paréntesis van alrededor de todo el cast: `((Planta) plantas.ver(0)).getNombre()`.

## Cuando el cast miente

Java te cree al compilar, pero al ejecutar revisa. Si el objeto no era lo que dijiste, el programa se detiene con un `ClassCastException`:

```java run error
public class Main {
    public static void main(String[] args) {
        Bolsa cosas = new Bolsa();
        cosas.meter("Helecho");
        cosas.meter(40);
        String nombre = (String) cosas.ver(0);
        String altura = (String) cosas.ver(1);
        System.out.println(nombre + " " + altura);
    }
}
```

Eso es lo que evitan los `<>` de `ArrayList<Planta>`: con ellos el error aparece al compilar y no hace falta el cast. Con una colección de `Object`, el cuidado es tuyo: mete un solo tipo de objeto en cada una y anota cuál es.

Un cast sobre `null` no falla. Si buscas algo que no está, `(Planta) plantas.ver(99)` deja `null` en la variable, y el problema aparece recién al usarla.

## Un recorrido con elemento actual

No todas las colecciones se recorren con un índice. `Riel` recuerda por dónde va, igual que un `Iterator`:

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

El recorrido tiene siempre la misma forma: ir al inicio, y mientras no se acabe, mirar el actual y avanzar.

```java run
public class Main {
    public static void main(String[] args) {
        Riel estaciones = new Riel();
        estaciones.enganchar("Bellavista");
        estaciones.enganchar("Francia");
        estaciones.enganchar("Barón");
        estaciones.enganchar("Portales");

        estaciones.alInicio();
        while (!estaciones.seAcabo()) {
            String nombre = (String) estaciones.actual();
            if (nombre.startsWith("B")) {
                estaciones.quitar();
            } else {
                System.out.println("Queda " + nombre);
                estaciones.avanzar();
            }
        }
    }
}
```

```output
Queda Francia
Queda Portales
```

Hay tres descuidos frecuentes, y ninguno da un mensaje claro:

- Sin `alInicio()`, el recorrido parte donde quedó el anterior. Funciona la primera vez y falla la segunda.
- Sin `avanzar()`, el ciclo no termina nunca.
- `quitar()` ya deja como actual al siguiente. Si además avanzas, te saltas uno.

```pip
idea: "El recorrido es siempre igual: ir al inicio y, mientras no se acabe, mirar el actual y avanzar."
question: Olvidas alInicio() en un método que recorre un Riel. ¿Qué pasa la segunda vez que lo llamas?
options:
  - Funciona igual
  - No recorre nada
  - El ciclo no termina
answer: 1
explain: El actual quedó después del último, así que se acaba apenas empieza.
```

Como hay un solo actual, tampoco puedes recorrer el mismo `Riel` dentro de otro recorrido suyo.

```quiz
question: Una Bolsa guarda objetos Planta. ¿Qué pasa con la línea String n = plantas.ver(0).getNombre();?
options:
  - Funciona, porque el objeto es una Planta
  - No compila, porque ver entrega un Object
  - Compila, y falla al ejecutar con ClassCastException
  - Deja null en n
answer: 1
explain: El compilador solo mira el tipo que promete el método, Object, y esa clase no tiene getNombre. Hace falta el cast, con paréntesis alrededor de todo.
```

```quiz
question: Un Riel tiene los números 4, 8, 6, 5. Recorres con while (!r.seAcabo()) { if ((int) r.actual() % 2 == 0) { r.quitar(); } r.avanzar(); }. ¿Qué queda?
options:
  - "5"
  - "8, 5"
  - "4, 6, 5"
  - "4, 8, 6, 5"
answer: 1
explain: Al quitar el 4, el actual pasa a ser el 8, y avanzar se lo salta. Después quita el 6, el actual pasa a ser el 5 y también se lo salta. Quedan 8 y 5. Falta un else antes de avanzar.
```
