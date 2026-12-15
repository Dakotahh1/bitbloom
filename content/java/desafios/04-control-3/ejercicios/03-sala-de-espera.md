---
title: Sala de espera
difficulty: media
minutes: 18
tags:
  - ArrayDeque
  - HashSet
summary: Una clase con una cola de atención donde nadie se repite y cualquiera se puede retirar.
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

Simula la sala de espera de un consultorio con una clase `SalaDeEspera`, que guarda la fila en una cola y no deja que nadie esté dos veces. La clase tiene un método para cada orden, y el `main` muestra los mensajes. Lee órdenes hasta `fin`:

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

class SalaDeEspera {
    private ArrayDeque<String> fila = new ArrayDeque<>();
    private HashSet<String> presentes = new HashSet<>();

    public boolean llega(String nombre) {
        if (!presentes.add(nombre)) {
            return false;
        }
        fila.offer(nombre);
        return true;
    }

    // Devuelve a la persona que pasa, o null si no hay nadie.
    public String atiende() {
        String nombre = fila.poll();
        if (nombre != null) {
            presentes.remove(nombre);
        }
        return nombre;
    }

    public boolean retira(String nombre) {
        if (!presentes.remove(nombre)) {
            return false;
        }
        fila.remove(nombre);
        return true;
    }

    @Override
    public String toString() {
        return fila.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SalaDeEspera sala = new SalaDeEspera();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("llega")) {
                String nombre = sc.next();
                if (!sala.llega(nombre)) {
                    System.out.println(nombre + " ya está esperando");
                }
            } else if (orden.equals("atiende")) {
                String nombre = sala.atiende();
                if (nombre == null) {
                    System.out.println("Sala vacía");
                } else {
                    System.out.println("Pasa " + nombre);
                }
            } else if (orden.equals("retira")) {
                String nombre = sc.next();
                if (sala.retira(nombre)) {
                    System.out.println("Se retira " + nombre);
                } else {
                    System.out.println(nombre + " no está esperando");
                }
            } else {
                System.out.println(sala);
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
La cola guarda el orden y el conjunto responde rápido si alguien está esperando, sin recorrer la fila. El costo es mantener las dos estructuras de acuerdo, y la clase lo asegura: como son privadas, cada entrada y cada salida pasan por un método que toca las dos. `poll` devuelve `null` cuando la cola está vacía, y `atiende` aprovecha eso para responder. `fila.remove(nombre)` quita a una persona del medio de la cola, algo que una fila de verdad también permite.
