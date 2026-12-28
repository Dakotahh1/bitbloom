---
title: Iterator y Hashtable
minutes: 12
---

## Un objeto que recorre

Todas las colecciones se recorren igual por dentro: con un **iterador**, un objeto que recuerda por dónde va. `hasNext()` dice si queda algo, y `next()` entrega el siguiente y avanza.

El for-each lo usa sin que lo veas. Escribirlo a mano sirve sobre todo para quitar elementos mientras recorres:

```java run
import java.util.ArrayList;
import java.util.Iterator;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> notas = new ArrayList<>();
        notas.add(55);
        notas.add(32);
        notas.add(38);
        notas.add(70);
        Iterator<Integer> it = notas.iterator();
        while (it.hasNext()) {
            int nota = it.next();
            if (nota < 40) {
                it.remove();
            }
        }
        System.out.println(notas);
    }
}
```

```output
[55, 70]
```

`it.remove()` quita de la lista lo último que entregó `next()`, y el recorrido sigue en su lugar. Con `notas.remove(...)` dentro de un for-each, el programa se habría detenido con un `ConcurrentModificationException`.

Cada llamada a `next()` avanza. Si necesitas el elemento dos veces en la misma vuelta, guárdalo en una variable, como `nota` en el ejemplo.

```pip
idea: Llama a `next()` una sola vez por vuelta y guarda lo que entregó. Si lo llamas dos veces, te saltas uno.
```

Los conjuntos también tienen `iterator()`. Un mapa no, pero sí sus partes: `mapa.keySet().iterator()` recorre las claves y `mapa.values().iterator()` los valores. Si quitas uno con el iterador, el par completo sale del mapa.

## Hashtable

Lo que `Vector` es para `ArrayList`, `Hashtable` lo es para `HashMap`: la versión anterior, que sigue en uso. Tiene los mismos `put`, `get`, `containsKey` y `remove`, y tres diferencias:

- Está sincronizada, como `Vector`.
- No acepta `null`. `tabla.put("a", null)` y `tabla.put(null, 1)` detienen el programa con un `NullPointerException`. Un `HashMap` acepta las dos cosas.
- Además de `keySet()` y `values()`, trae `keys()` y `elements()`, que entregan un `Enumeration`, el antecesor de `Iterator`.

```java run
import java.util.Enumeration;
import java.util.Hashtable;

public class Main {
    public static void main(String[] args) {
        Hashtable<String, Integer> horas = new Hashtable<>();
        horas.put("Ana", 12);
        horas.put("Luis", 8);
        horas.put("Rosa", 15);
        int total = 0;
        Enumeration<Integer> e = horas.elements();
        while (e.hasMoreElements()) {
            total += e.nextElement();
        }
        System.out.println("Horas: " + total);
        System.out.println("Personas: " + horas.size());
    }
}
```

```output
Horas: 35
Personas: 3
```

`hasMoreElements()` y `nextElement()` son lo mismo que `hasNext()` y `next()`, sin la opción de quitar. Con `elements()` recorres los valores y con `keys()` las claves. Igual que en un `HashMap`, no hay un orden definido: si lo necesitas, pasa las claves a un `TreeMap`.

```quiz
question: 'Una lista tiene [4, 20, 6]. Recorres con while (it.hasNext()) { if (it.next() > 10) { System.out.println(it.next()); } }. ¿Qué se muestra?'
options:
  - "20"
  - "6"
  - Nada
  - 20 y 6
answer: 1
explain: El primer next() de la vuelta entrega el 20 y lo compara. El segundo ya avanzó, así que entrega el 6. Para mostrar el mismo que comparaste, guárdalo en una variable.
```

```quiz
question: ¿Cuál de estas líneas detiene el programa?
options:
  - new HashMap<String, Integer>().put("a", null);
  - new Hashtable<String, Integer>().get("a");
  - new Hashtable<String, Integer>().put("a", null);
  - new HashMap<String, Integer>().put(null, 1);
answer: 2
explain: Hashtable no acepta null, ni como clave ni como valor. HashMap acepta los dos. Y get con una clave que no está entrega null en ambas, sin detener nada.
```
