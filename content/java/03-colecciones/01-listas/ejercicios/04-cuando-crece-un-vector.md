---
title: Cuándo crece un Vector
difficulty: facil
minutes: 8
tags:
  - Vector
  - capacity
summary: Agrega elementos a un Vector y muestra en qué momento cambia su capacidad.
hints:
  - El constructor new Vector<>(inicial, incremento) recibe los dos primeros números de la entrada.
  - text: Guarda la capacidad en una variable antes de cada add y compárala con la de después.
    after: 2
tests:
  - in: |-
      3
      2
      8
    out: |
      Capacidad inicial: 3
      Con 4 elementos: 5
      Con 6 elementos: 7
      Con 8 elementos: 9
      Espacios libres: 1
  - in: |-
      2
      0
      10
    out: |
      Capacidad inicial: 2
      Con 3 elementos: 4
      Con 5 elementos: 8
      Con 9 elementos: 16
      Espacios libres: 6
  - in: |-
      5
      10
      5
    hidden: true
    out: |
      Capacidad inicial: 5
      Espacios libres: 0
  - in: |-
      1
      1
      4
    hidden: true
    out: |
      Capacidad inicial: 1
      Con 2 elementos: 2
      Con 3 elementos: 3
      Con 4 elementos: 4
      Espacios libres: 0
---

Lee, uno por línea, la capacidad inicial de un `Vector`, de a cuánto crece y cuántos elementos vas a agregar. Crea el `Vector` con esos datos, muestra su capacidad y agrega los números 1, 2, 3 y así. Cada vez que la capacidad cambie, muestra con cuántos elementos quedó y la capacidad nueva. Al final, muestra cuántos espacios quedaron libres.

Con esta entrada:

```text
3
2
8
```

la salida es:

```output
Capacidad inicial: 3
Con 4 elementos: 5
Con 6 elementos: 7
Con 8 elementos: 9
Espacios libres: 1
```

Si el incremento es 0, la capacidad se duplica. Con `2`, `0` y `10`:

```output
Capacidad inicial: 2
Con 3 elementos: 4
Con 5 elementos: 8
Con 9 elementos: 16
Espacios libres: 6
```

<!-- solucion -->
```java
import java.io.*;
import java.util.Vector;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int inicial = Integer.parseInt(lector.readLine());
        int incremento = Integer.parseInt(lector.readLine());
        int n = Integer.parseInt(lector.readLine());
        Vector<Integer> v = new Vector<>(inicial, incremento);
        System.out.println("Capacidad inicial: " + v.capacity());
        for (int i = 1; i <= n; i++) {
            int antes = v.capacity();
            v.add(i);
            if (v.capacity() != antes) {
                System.out.println("Con " + v.size() + " elementos: " + v.capacity());
            }
        }
        System.out.println("Espacios libres: " + (v.capacity() - v.size()));
    }
}
```

<!-- explicacion -->
Cada cambio de capacidad es un arreglo nuevo al que se copia todo lo anterior. Creciendo de a poco se copia muy seguido; duplicando, cada vez menos: para guardar mil elementos, con incremento 2 hay cientos de copias y duplicando solo una decena. El precio es el espacio que queda sin usar. `ArrayList` hace lo mismo por dentro, crece en la mitad de su tamaño y no te deja ver su capacidad.

<!-- pasos -->
1. Lee los tres números y crea el Vector con la capacidad y el incremento.
2. Muestra la capacidad con la que parte.
3. Antes de agregar cada número, guarda la capacidad que hay en ese momento.
4. Después de agregarlo, compárala: si cambió, muestra cuántos elementos hay y la capacidad nueva.
5. Los espacios libres son la capacidad menos los elementos.

<!-- ojo -->
No calcules tú cuánto crece: pregúntaselo al Vector antes y después.

<!-- pregunta -->
```quiz
question: Un Vector parte con capacidad 2 y crece de a 3. Con 6 elementos, ¿cuántos espacios libres quedan?
options:
  - "0"
  - "2"
  - "5"
answer: 1
explain: Llega a 5 con el tercero y a 8 con el sexto. 8 - 6 son 2.
```
