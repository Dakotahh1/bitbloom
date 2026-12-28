---
title: Todo lo que se puede esconder
minutes: 18
---

Encapsular suele explicarse como «poner los atributos en `private`». Es el primer paso, pero la idea es más grande: **esconder lo que puede cambiar**, para que al cambiarlo no se entere el resto del programa. Y no solo cambian los datos.

| Se esconde | Ejemplo | Qué se puede cambiar después |
| --- | --- | --- |
| los datos | `Casillero` no muestra el código | cómo se guarda |
| el algoritmo | `diccionario.buscar("sol")` no dice cómo busca | una búsqueda lineal por una binaria |
| el tipo | `Fiesta` recibe un `Parlante`, sin saber cuál | la marca, o agregar una nueva |
| el diseño | `Main` solo le habla a `Gimnasio` | qué clases hay detrás |
| la creación | un método decide qué objeto crear | cuándo, cuántos y de qué clase |

## Esconder la creación

En casi todos los programas que has escrito, `Main` elige la clase con un `new`. Si esa elección tiene reglas, conviene dejarla en un solo lugar:

```java run
interface Saludo {
    String para(String nombre);
}

class Saludos {
    /** Entrega el saludo que corresponde a esa hora. */
    public static Saludo aLas(int hora) {
        if (hora < 12) {
            return nombre -> "Buenos días, " + nombre;
        }
        if (hora < 20) {
            return nombre -> "Buenas tardes, " + nombre;
        }
        return nombre -> "Buenas noches, " + nombre;
    }
}

public class Main {
    public static void main(String[] args) {
        for (int hora = 8; hora < 24; hora += 7) {
            Saludo s = Saludos.aLas(hora);
            System.out.println(s.para("Elena"));
        }
    }
}
```

```output
Buenos días, Elena
Buenas tardes, Elena
Buenas noches, Elena
```

`Main` no sabe cuántos saludos existen, dónde están los límites ni si detrás hay clases o lambdas. Agregar un saludo de Año Nuevo es asunto de `Saludos`.

```pip
idea: Un método que entrega el objeto ya elegido deja esa decisión en un solo lugar.
question: Ahora la tarde empieza a las 13. ¿Dónde se cambia?
options:
  - En Main
  - En Saludos
  - En todas las clases que saludan
answer: 1
explain: El límite está escrito solo ahí. Los demás piden un saludo y lo usan.
```

## Por dónde se escapa

Se pueden tener todos los atributos privados y aun así perder el control. El escape más común es entregar la colección de adentro:

```java run
import java.util.ArrayList;

class Taller {
    private static final int CUPO = 2;
    private ArrayList<String> inscritos = new ArrayList<>();

    public boolean inscribir(String nombre) {
        if (inscritos.size() == CUPO) {
            return false;
        }
        return inscritos.add(nombre);
    }

    public ArrayList<String> getInscritos() {
        return inscritos;
    }
}

public class Main {
    public static void main(String[] args) {
        Taller taller = new Taller();
        taller.inscribir("Ana");
        taller.inscribir("Luis");
        System.out.println(taller.inscribir("Sol"));
        taller.getInscritos().add("Sol");
        System.out.println(taller.getInscritos());
    }
}
```

```output
false
[Ana, Luis, Sol]
```

El cupo era 2 y hay tres inscritos. `inscritos` es privado, pero `getInscritos` entrega una referencia a la misma lista, y quien la recibe puede hacer lo que quiera con ella. Hay dos arreglos:

- Entregar una copia: `return new ArrayList<>(inscritos);`. Quien la reciba puede cambiarla sin afectar al taller.
- No entregarla, y ofrecer lo que se necesita: `cuantos()`, `estaInscrito(nombre)`, un `toString`.

El segundo suele ser mejor, porque además esconde que adentro hay un `ArrayList`. Lo mismo pasa al revés: si un constructor guarda la lista que recibe sin copiarla, quien la creó todavía tiene una referencia a ella.

```pip
idea: Antes de devolver una lista o un arreglo, piensa qué pasaría si quien lo recibe lo vacía.
```

## Encontrar lo que varía

Al diseñar, vale la pena preguntarse: **¿qué de esto podría ser distinto en un año?** La forma de calcular un precio, el lugar donde se guardan los datos, las marcas con que se trabaja. A cada respuesta conviene ponerle una pared alrededor: una clase, un método o una interfaz. Lo que nadie espera que cambie puede quedar simple.

```quiz
question: "Una clase ofrece getFechas(), que devuelve su ArrayList privado. ¿Qué problema tiene?"
options:
  - No compila, porque el atributo es privado
  - Quien la recibe puede modificar los datos de la clase sin pasar por sus métodos
  - La lista llega vacía
  - Ninguno, porque el atributo es privado
answer: 1
explain: private protege el nombre del atributo, no el objeto. Al devolver la referencia, dos partes del programa comparten la misma lista.
```

```quiz
question: "Un método ordenar() pasa de comparar todos con todos a usar Collections.sort. ¿Qué clase de encapsulación permitió no tocar nada más?"
options:
  - La de los datos
  - La del algoritmo
  - La del tipo
  - La de la creación
answer: 1
explain: Quien llama a ordenar() solo sabe que la lista queda ordenada. Cómo se logra estaba escondido dentro del método.
```
