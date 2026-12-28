---
title: Semáforos sincronizados
difficulty: media
minutes: 15
tags:
  - referencias
  - arreglos de objetos
summary: Varios cruces de una avenida comparten el mismo semáforo, y al cambiar uno cambian todos.
hints:
  - Al principio cada cruce tiene su propio semáforo, así que hay un new por cruce.
  - text: Unir dos cruces es hacer que las dos posiciones del arreglo apunten al mismo objeto. No hay que copiar el color.
    after: 2
  - text: 'Para contar semáforos distintos, cuenta la posición i solo si ninguna anterior apunta al mismo objeto. Aquí == es justo lo que necesitas.'
    after: 3
tests:
  - in: |-
      4
      avanzar 2
      ver
      unir 1 3
      avanzar 3
      ver
      contar
      fin
    out: |
      V A V V
      A A A V
      Semáforos: 3
  - in: |-
      1
      avanzar 1
      avanzar 1
      ver
      avanzar 1
      ver
      contar
      fin
    out: |
      R
      V
      Semáforos: 1
  - in: |-
      5
      unir 1 2
      unir 2 3
      avanzar 1
      ver
      contar
      avanzar 5
      unir 5 2
      avanzar 5
      ver
      contar
      unir 4 4
      contar
      fin
    hidden: true
    out: |
      A A A V V
      Semáforos: 3
      A R A V R
      Semáforos: 3
      Semáforos: 3
  - in: |-
      3
      unir 1 2
      unir 1 3
      avanzar 2
      ver
      contar
      fin
    hidden: true
    out: |
      A A A
      Semáforos: 1
---

Una avenida tiene `n` cruces, numerados desde 1. Cada uno parte con su propio semáforo en verde, y al avanzar pasa de verde a amarillo, de amarillo a rojo y de rojo a verde. Para que los autos no se detengan en cada esquina, varios cruces se pueden conectar al mismo semáforo.

Escribe una clase `Semaforo`, con su color, y una clase `Avenida`, que guarda en un arreglo el semáforo de cada cruce. Lee `n` y después órdenes hasta `fin`:

- `avanzar c`: avanza el semáforo del cruce `c`. Si otros cruces usan el mismo, también cambian;
- `unir a b`: desde ahora, el cruce `b` usa el semáforo del cruce `a`. Los demás no cambian;
- `ver`: muestra la letra de cada cruce, `V`, `A` o `R`, separadas por un espacio;
- `contar`: muestra cuántos semáforos distintos hay en uso.

Con esta entrada:

```text
4
avanzar 2
ver
unir 1 3
avanzar 3
ver
contar
fin
```

la salida es:

```output
V A V V
A A A V
Semáforos: 3
```

<!-- plantilla -->
```java
import java.io.*;

class Semaforo {

}

class Avenida {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Avenida avenida = new Avenida(Integer.parseInt(lector.readLine()));

    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Semaforo {
    private static final char[] COLORES = {'V', 'A', 'R'};
    private int actual;

    public void avanzar() {
        actual = (actual + 1) % COLORES.length;
    }

    public char getColor() {
        return COLORES[actual];
    }
}

class Avenida {
    private Semaforo[] cruces;

    public Avenida(int n) {
        cruces = new Semaforo[n];
        for (int i = 0; i < n; i++) {
            cruces[i] = new Semaforo();
        }
    }

    public void avanzar(int cruce) {
        cruces[cruce - 1].avanzar();
    }

    public void unir(int a, int b) {
        cruces[b - 1] = cruces[a - 1];
    }

    public int contarSemaforos() {
        int distintos = 0;
        for (int i = 0; i < cruces.length; i++) {
            boolean repetido = false;
            for (int j = 0; j < i; j++) {
                if (cruces[j] == cruces[i]) {
                    repetido = true;
                }
            }
            if (!repetido) {
                distintos++;
            }
        }
        return distintos;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (Semaforo s : cruces) {
            if (sb.length() > 0) {
                sb.append(' ');
            }
            sb.append(s.getColor());
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Avenida avenida = new Avenida(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            switch (p[0]) {
                case "avanzar":
                    avenida.avanzar(Integer.parseInt(p[1]));
                    break;
                case "unir":
                    avenida.unir(Integer.parseInt(p[1]), Integer.parseInt(p[2]));
                    break;
                case "ver":
                    System.out.println(avenida);
                    break;
                default:
                    System.out.println("Semáforos: " + avenida.contarSemaforos());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`unir` es una sola asignación. Después de ella hay dos posiciones que apuntan al mismo semáforo, y `avanzar` cambia ese objeto, así que el cambio se ve desde los dos cruces sin copiar nada. El semáforo que tenía antes el cruce `b` queda sin uso, a menos que otro cruce también lo tenga; por eso en `unir 5 2`, con el 2 ya conectado al 1 y al 3, esos dos siguen juntos. Casi siempre los objetos se comparan con un método, pero aquí la pregunta es si son el mismo objeto, y para eso existe `==`.

<!-- pasos -->
1. El semáforo guarda en qué color va y sabe pasar al siguiente. Después del rojo vuelve al verde.
2. La avenida crea un semáforo propio para cada cruce.
3. Unir es hacer que un cruce apunte al mismo objeto que el otro.
4. Para contar, mira si cada cruce usa un objeto que ya apareció en un cruce anterior.
5. Para ver, recorre los cruces y junta sus letras con un espacio.

<!-- ojo -->
Dos semáforos en verde no son el mismo semáforo.

<!-- pregunta -->
```quiz
question: Hay 3 cruces. Llega unir 1 2 y después unir 3 1. ¿Cuántos semáforos distintos quedan en uso?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: El cruce 1 pasa al semáforo del 3, pero el 2 se queda con el que compartían.
```
