---
title: Conjuntos, pilas y colas
minutes: 20
---

## Conjuntos

Un **conjunto** guarda elementos sin repetirlos. Agregar uno que ya está no hace nada, y preguntar si algo está es tan rápido como en un mapa:

```java run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<String> visitados = new TreeSet<>();
        System.out.println(visitados.add("Valparaíso"));
        visitados.add("Arica");
        System.out.println(visitados.add("Valparaíso"));
        visitados.add("Chillán");
        System.out.println(visitados);
        System.out.println(visitados.contains("Arica"));
    }
}
```

```output
true
false
[Arica, Chillán, Valparaíso]
true
```

`add` devuelve `false` cuando el elemento ya estaba, lo que sirve para detectar repetidos. Como con los mapas, hay tres variantes que se usan igual: `HashSet` no garantiza ningún orden, `TreeSet` mantiene los elementos ordenados y `LinkedHashSet` los mantiene en el orden en que llegaron.

```pip
idea: Un conjunto no guarda repetidos, y `add` te dice si el elemento era nuevo.
question: Agregas 3, 1, 3 y 2 a un TreeSet. ¿Qué muestra println?
options:
  - "[3, 1, 2]"
  - "[1, 2, 3]"
  - "[1, 2, 3, 3]"
answer: 1
explain: Sin repetidos, y de menor a mayor porque es un TreeSet.
```

Con `addAll`, `retainAll` y `removeAll` se hacen las operaciones de conjuntos. Como cambian el conjunto que las llama, se aplican sobre una copia:

```java run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> a = new TreeSet<>();
        TreeSet<Integer> b = new TreeSet<>();
        for (int i = 1; i <= 6; i++) {
            a.add(i);
        }
        for (int i = 4; i <= 9; i++) {
            b.add(i);
        }
        TreeSet<Integer> union = new TreeSet<>(a);
        union.addAll(b);
        TreeSet<Integer> interseccion = new TreeSet<>(a);
        interseccion.retainAll(b);
        TreeSet<Integer> soloA = new TreeSet<>(a);
        soloA.removeAll(b);
        System.out.println(union);
        System.out.println(interseccion);
        System.out.println(soloA);
    }
}
```

```output
[1, 2, 3, 4, 5, 6, 7, 8, 9]
[4, 5, 6]
[1, 2, 3]
```

## Colecciones dentro de colecciones

El valor de un mapa puede ser una lista, y así cada clave guarda varios datos. Por ejemplo, los alumnos inscritos en cada ramo:

```java run
import java.util.ArrayList;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] inscripciones = {"Cálculo Ana", "Física Luis", "Cálculo Pip", "Física Ana"};
        TreeMap<String, ArrayList<String>> ramos = new TreeMap<>();
        for (String linea : inscripciones) {
            String[] partes = linea.split(" ");
            String ramo = partes[0];
            if (!ramos.containsKey(ramo)) {
                ramos.put(ramo, new ArrayList<>());
            }
            ramos.get(ramo).add(partes[1]);
        }
        System.out.println(ramos);
        System.out.println(ramos.get("Cálculo").size());
    }
}
```

```output
{Cálculo=[Ana, Pip], Física=[Luis, Ana]}
2
```

La primera vez que aparece un ramo, se le crea su lista vacía; después, `ramos.get(ramo)` entrega esa lista y se le agrega el alumno. Como el mapa guarda una referencia, agregar a la lista que entrega `get` cambia la lista que está en el mapa.

```pip
idea: Si el valor es una lista, créala la primera vez que aparece la clave. Desde ahí solo agregas.
question: Después de agregar a la lista que entregó get, ¿hay que guardarla de nuevo con put?
options:
  - Sí, siempre
  - No, es la misma lista
  - Solo la primera vez
answer: 1
explain: get entrega la lista que está en el mapa, no una copia.
```

## Pilas y colas

Una **pila** saca primero lo último que entró, como una pila de platos. Una **cola** saca primero lo que entró primero, como una fila. `ArrayDeque` sirve para las dos:

```java run
import java.util.ArrayDeque;

public class Main {
    public static void main(String[] args) {
        ArrayDeque<String> pila = new ArrayDeque<>();
        pila.push("uno");
        pila.push("dos");
        pila.push("tres");
        System.out.println(pila.pop() + " " + pila.peek());

        ArrayDeque<String> cola = new ArrayDeque<>();
        cola.offer("Ana");
        cola.offer("Luis");
        cola.offer("Pip");
        System.out.println(cola.poll() + " " + cola.peek());
        System.out.println(cola.size());
    }
}
```

```output
tres dos
Ana Luis
2
```

| Como pila | Como cola | Hace |
| --- | --- | --- |
| `push(x)` | `offer(x)` | agrega |
| `pop()` | `poll()` | saca y entrega el siguiente |
| `peek()` | `peek()` | entrega el siguiente sin sacarlo |

Con la cola vacía, `poll()` y `peek()` entregan `null`; con la pila vacía, `pop()` detiene el programa. Pregunta antes con `isEmpty()`. Las `Stack` que viste con las listas también sirven, y para colas vas a encontrar `Queue<String> cola = new LinkedList<>();`, pero `ArrayDeque` es la opción recomendada hoy.

```quiz
question: Con una pila vacía haces push(1), push(2), pop(), push(3). ¿Qué entrega peek()?
options:
  - "1"
  - "2"
  - "3"
  - "null"
answer: 2
explain: Después de push(1) y push(2), pop saca el 2. Queda el 1, y push(3) lo deja encima. peek entrega el de arriba, el 3.
```
