---
title: Sala de espera
difficulty: media
minutes: 18
tags:
  - ArrayDeque
  - HashSet
summary: Una cola de atención donde nadie se repite y cualquiera se puede retirar.
tests:
  - in: |-
      llega Ana
      llega Luis
      llega Ana
      llega Pip
      espera
      retira Luis
      atiende
      retira Bruno
      espera
      atiende
      atiende
      fin
    out: |
      Ana ya está esperando
      [Ana, Luis, Pip]
      Se retira Luis
      Pasa Ana
      Bruno no está esperando
      [Pip]
      Pasa Pip
      Sala vacía
  - in: |-
      espera
      atiende
      fin
    out: |
      []
      Sala vacía
  - in: |-
      llega a
      atiende
      llega a
      llega b
      retira a
      llega a
      espera
      fin
    hidden: true
    out: |
      Pasa a
      Se retira a
      [b, a]
---

Simula la sala de espera de un consultorio. Lee órdenes hasta `fin`:

- `llega nombre`: la persona se pone al final, o muestra `nombre ya está esperando`.
- `atiende`: muestra `Pasa nombre` con la primera de la fila, que sale, o `Sala vacía`.
- `retira nombre`: la persona deja la fila y se muestra `Se retira nombre`, o `nombre no está esperando`.
- `espera`: muestra la fila del primero al último, con el formato de `println` de una colección.

Con esta entrada:

```text
llega Ana
llega Luis
llega Ana
llega Pip
espera
retira Luis
atiende
retira Bruno
espera
atiende
atiende
fin
```

la salida es:

```output
Ana ya está esperando
[Ana, Luis, Pip]
Se retira Luis
Pasa Ana
Bruno no está esperando
[Pip]
Pasa Pip
Sala vacía
```

<!-- solucion -->
```java
import java.util.ArrayDeque;
import java.util.HashSet;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayDeque<String> fila = new ArrayDeque<>();
        HashSet<String> presentes = new HashSet<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("llega")) {
                String nombre = sc.next();
                if (presentes.add(nombre)) {
                    fila.offer(nombre);
                } else {
                    System.out.println(nombre + " ya está esperando");
                }
            } else if (orden.equals("atiende")) {
                if (fila.isEmpty()) {
                    System.out.println("Sala vacía");
                } else {
                    String nombre = fila.poll();
                    presentes.remove(nombre);
                    System.out.println("Pasa " + nombre);
                }
            } else if (orden.equals("retira")) {
                String nombre = sc.next();
                if (presentes.remove(nombre)) {
                    fila.remove(nombre);
                    System.out.println("Se retira " + nombre);
                } else {
                    System.out.println(nombre + " no está esperando");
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
La cola guarda el orden y el conjunto responde rápido si alguien está esperando, sin recorrer la fila. Como en los préstamos de la biblioteca, el costo es mantener las dos estructuras de acuerdo: cada entrada y cada salida tocan las dos. `fila.remove(nombre)` quita a una persona del medio de la cola, algo que una fila de verdad también permite.
