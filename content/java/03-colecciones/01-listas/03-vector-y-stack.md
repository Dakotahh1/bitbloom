---
title: Vector y Stack
minutes: 12
---

`ArrayList` no fue la primera lista de Java. Antes estaba `Vector`, y sobre ella se hizo `Stack`, la pila. Las dos siguen en `java.util` y aparecen en mucho código, así que conviene saber leerlas.

## Vector

Un `Vector` tiene todos los métodos de `ArrayList`. Además conserva los que traía al principio, con nombres más largos:

| Método antiguo | Hace lo mismo que |
| --- | --- |
| `addElement(x)` | `add(x)` |
| `insertElementAt(x, i)` | `add(i, x)` |
| `elementAt(i)` | `get(i)` |
| `firstElement()`, `lastElement()` | `get(0)`, `get(size() - 1)` |
| `removeElement(x)` | `remove(x)` |
| `removeElementAt(i)` | `remove(i)` |
| `removeAllElements()` | `clear()` |

Cuidado con `insertElementAt`: recibe primero el elemento y después la posición, al revés que `add`.

```java run
import java.util.Vector;

public class Main {
    public static void main(String[] args) {
        Vector<String> andenes = new Vector<>(3, 2);
        andenes.addElement("Norte");
        andenes.addElement("Sur");
        andenes.insertElementAt("Centro", 1);
        System.out.println(andenes + ", capacidad " + andenes.capacity());
        andenes.add("Costa");
        System.out.println(andenes.size() + " andenes, capacidad " + andenes.capacity());
        System.out.println(andenes.firstElement() + " y " + andenes.lastElement());
    }
}
```

```output
[Norte, Centro, Sur], capacidad 3
4 andenes, capacidad 5
Norte y Costa
```

El tamaño es cuántos elementos hay; la **capacidad**, cuántos caben en el arreglo que la lista usa por dentro. Al crear un `Vector` puedes elegir la capacidad inicial y de a cuánto crece: `new Vector<>(3, 2)` parte con 3 y suma 2 cada vez que se llena. Sin el segundo número, la capacidad se duplica.

```pip
idea: Tamaño es cuántos hay. Capacidad es cuántos caben antes de tener que crecer.
question: Un Vector tiene capacidad 10 y 3 elementos. ¿Qué entrega size()?
options:
  - "3"
  - "7"
  - "10"
answer: 0
explain: size cuenta los que hay. Los que caben los dice capacity.
```

La otra diferencia no se ve en el código: los métodos de `Vector` están **sincronizados**. Si un programa hace varias tareas a la vez y todas tocan la misma lista, cada llamada espera a que termine la anterior. Esa espera cuesta tiempo aunque el programa haga una sola cosa, y por eso hoy la opción normal es `ArrayList`.

## Stack

Una **pila** saca primero lo último que entró, como una pila de platos. `Stack` es un `Vector` con los métodos de una pila:

| Método | Hace |
| --- | --- |
| `push(x)` | pone `x` encima |
| `pop()` | saca el de encima y lo entrega |
| `peek()` | entrega el de encima sin sacarlo |
| `isEmpty()` | dice si está vacía |
| `search(x)` | a qué distancia de la cima está `x`, contando desde 1, o `-1` |

```java run
import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        Stack<String> paginas = new Stack<>();
        paginas.push("inicio");
        paginas.push("noticias");
        paginas.push("clima");
        System.out.println("Estás en " + paginas.peek());
        paginas.pop();
        System.out.println("Volviste a " + paginas.peek());
        System.out.println(paginas);
    }
}
```

```output
Estás en clima
Volviste a noticias
[inicio, noticias]
```

Así funciona el botón para volver de un navegador. Al mostrar la pila, la cima queda a la derecha.

Con la pila vacía, `pop()` y `peek()` detienen el programa con un `EmptyStackException`. Pregunta antes con `isEmpty()`.

```pip
idea: En una pila sale primero lo último que entró. `pop` lo saca y `peek` solo lo mira.
question: Pones 4, 7 y 9 en una pila y llamas dos veces a peek(). ¿Qué entrega?
options:
  - "9 y 7"
  - "9 y 9"
  - "4 y 7"
answer: 1
explain: peek no saca nada, así que el 9 sigue encima.
```

Como es un `Vector`, una `Stack` también acepta `get(i)` o `add(0, x)`. Evítalos: quien lee tu código espera que en una pila solo se toque la cima. En el tema que sigue vas a conocer `ArrayDeque`, la clase que hoy se recomienda para pilas y colas.

```quiz
question: Creas un Vector<Integer> v = new Vector<>(4, 3) y le agregas 8 elementos. ¿Qué entrega v.capacity()?
options:
  - "8"
  - "7"
  - "10"
  - "16"
answer: 2
explain: Parte con 4 espacios y crece de a 3. El quinto elemento lo lleva a 7 y el octavo a 10. El tamaño, en cambio, es 8.
```

```quiz
question: Con una Stack<Integer> vacía haces push(5), push(8), pop() y push(2). ¿Qué muestra println?
options:
  - "[5, 8, 2]"
  - "[2, 5]"
  - "[5, 2]"
  - "[8, 2]"
answer: 2
explain: pop saca el 8, que era el último en entrar. Quedan el 5 abajo y el 2 encima, y la cima se muestra a la derecha.
```
