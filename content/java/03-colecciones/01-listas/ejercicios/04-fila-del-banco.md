---
title: Fila del banco
difficulty: media
minutes: 10
tags:
  - ArrayList
  - remove(0)
summary: Atiende a las personas en el orden en que llegaron.
hints:
  - Guarda la fila en un ArrayList<String>. Quien llega se agrega al final y se atiende al de la posición 0.
  - text: remove(0) quita al primero y lo devuelve, así que puedes mostrarlo en la misma línea.
    after: 2
tests:
  - in: |-
      llega Ana
      llega Luis
      atiende
      llega Pip
      fila
      atiende
      atiende
      atiende
      fin
    out: |
      Atendiendo a Ana
      [Luis, Pip]
      Atendiendo a Luis
      Atendiendo a Pip
      Nadie en la fila
  - in: |-
      fila
      fin
    out: |
      []
  - in: |-
      llega A
      llega B
      llega C
      atiende
      fila
      llega D
      fila
      fin
    hidden: true
    out: |
      Atendiendo a A
      [B, C]
      [B, C, D]
---

Simula la fila de un banco. Lee órdenes hasta `fin`:

- `llega nombre`: la persona se pone al final de la fila.
- `atiende`: muestra `Atendiendo a ` y el nombre de quien está primero, que sale de la fila, o `Nadie en la fila`.
- `fila`: muestra la fila completa, del primero al último, con el formato de `println` de una lista.

Con esta entrada:

```text
llega Ana
llega Luis
atiende
llega Pip
fila
atiende
atiende
atiende
fin
```

la salida es:

```output
Atendiendo a Ana
[Luis, Pip]
Atendiendo a Luis
Atendiendo a Pip
Nadie en la fila
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> fila = new ArrayList<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("llega")) {
                fila.add(sc.next());
            } else if (orden.equals("atiende")) {
                if (fila.isEmpty()) {
                    System.out.println("Nadie en la fila");
                } else {
                    System.out.println("Atendiendo a " + fila.remove(0));
                }
            } else {
                System.out.println(fila);
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Una fila donde el primero en llegar es el primero en salir se llama **cola**. Con una lista funciona, aunque `remove(0)` corre todos los elementos una posición. Para filas muy largas, Java tiene una estructura hecha para esto, `ArrayDeque`, que vas a ver en el próximo tema.
