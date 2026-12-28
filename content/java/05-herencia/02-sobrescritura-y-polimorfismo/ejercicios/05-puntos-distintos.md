---
title: Puntos distintos
difficulty: media
minutes: 12
tags:
  - equals
  - hashCode
summary: Usa equals y hashCode para que un HashSet reconozca puntos iguales.
hints:
  - Sin equals ni hashCode, dos puntos con las mismas coordenadas son objetos distintos para el HashSet.
  - text: 'equals recibe un Object: revisa con instanceof que sea un Punto y compara x e y. hashCode devuelve Objects.hash(x, y).'
    after: 2
tests:
  - in: |-
      5
      1 2
      3 4
      1 2
      0 0
      3 4
      2
      1 2
      5 5
    out: |
      Puntos distintos: 3
      (1, 2) está
      (5, 5) no está
  - in: |-
      1
      0 0
      1
      0 0
    out: |
      Puntos distintos: 1
      (0, 0) está
  - in: |-
      3
      -1 1
      1 -1
      -1 1
      2
      1 -1
      -1 -1
    hidden: true
    out: |
      Puntos distintos: 2
      (1, -1) está
      (-1, -1) no está
---

Escribe una clase `Punto` con coordenadas enteras, con `equals` y `hashCode` para que dos puntos con las mismas coordenadas sean iguales. Lee `n` puntos y guárdalos en un `HashSet<Punto>`. Después lee `m` consultas, cada una un punto, y di si estaba entre los leídos.

Con esta entrada:

```text
5
1 2
3 4
1 2
0 0
3 4
2
1 2
5 5
```

la salida es:

```output
Puntos distintos: 3
(1, 2) está
(5, 5) no está
```

<!-- solucion -->
```java
import java.util.HashSet;
import java.util.Objects;
import java.util.Scanner;

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Punto otro)) {
            return false;
        }
        return x == otro.x && y == otro.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        HashSet<Punto> puntos = new HashSet<>();
        for (int i = 0; i < n; i++) {
            puntos.add(new Punto(sc.nextInt(), sc.nextInt()));
        }
        System.out.println("Puntos distintos: " + puntos.size());
        int m = sc.nextInt();
        for (int i = 0; i < m; i++) {
            Punto p = new Punto(sc.nextInt(), sc.nextInt());
            System.out.println(p + (puntos.contains(p) ? " está" : " no está"));
        }
    }
}
```

<!-- explicacion -->
Borra el `hashCode` y prueba: el conjunto vuelve a guardar repetidos, porque busca cada punto en el lugar que indica su código, y dos puntos iguales caen en lugares distintos. Por eso `equals` y `hashCode` se sobrescriben siempre juntos, y con los mismos datos.

<!-- pasos -->
1. El punto guarda sus dos coordenadas y sabe mostrarse.
2. Es igual a otro objeto si ese también es un punto y tiene las mismas dos coordenadas.
3. El hashCode se calcula con esas mismas coordenadas.
4. Mete los puntos en el conjunto: los repetidos quedan una sola vez.
5. Por cada consulta, crea un punto y pregunta si el conjunto lo contiene.

<!-- ojo -->
Si olvidas el hashCode, el conjunto puede guardar repetidos aunque equals esté bien.

<!-- pregunta -->
```quiz
question: Lees los puntos (1, 2), (2, 1) y (1, 2). ¿Cuántos puntos distintos hay?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: El (2, 1) tiene las coordenadas al revés, así que es otro punto.
```
