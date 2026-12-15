---
title: Atrás y adelante
difficulty: dificil
minutes: 18
tags:
  - ArrayList
  - pilas
summary: Simula los botones atrás y adelante de un navegador.
hints:
  - Usa dos listas, una para las páginas de atrás y otra para las de adelante, más la página actual en un String.
  - text: Al visitar una página nueva, la actual pasa al final de atrás y la lista de adelante se vacía.
    after: 2
  - text: Al ir atrás, la actual pasa al final de adelante y la última de atrás pasa a ser la actual. Ir adelante es lo mismo al revés.
    after: 3
tests:
  - in: |-
      visitar bitbloom.cl
      visitar bitbloom.cl/java
      visitar bitbloom.cl/java/listas
      atras
      atras
      adelante
      visitar bitbloom.cl/c
      adelante
      atras
      atras
      atras
      fin
    out: |
      bitbloom.cl
      bitbloom.cl/java
      bitbloom.cl/java/listas
      bitbloom.cl/java
      bitbloom.cl
      bitbloom.cl/java
      bitbloom.cl/c
      No hay páginas adelante
      bitbloom.cl/c
      bitbloom.cl/java
      bitbloom.cl
      inicio
  - in: |-
      atras
      adelante
      fin
    out: |
      No hay páginas atrás
      inicio
      No hay páginas adelante
      inicio
  - in: |-
      visitar a
      atras
      adelante
      adelante
      visitar b
      atras
      visitar c
      adelante
      fin
    hidden: true
    out: |
      a
      inicio
      a
      No hay páginas adelante
      a
      b
      a
      c
      No hay páginas adelante
      c
---

El navegador parte en la página `inicio`. Lee órdenes hasta `fin` y, después de cada una, muestra la página actual:

- `visitar página`: abre la página. Lo que había adelante se pierde, como en un navegador de verdad.
- `atras`: vuelve a la página anterior.
- `adelante`: avanza a la página de la que se volvió.

Si no hay adónde ir, la página no cambia y se muestra antes `No hay páginas atrás` o `No hay páginas adelante`.

Con esta entrada:

```text
visitar bitbloom.cl
visitar bitbloom.cl/java
visitar bitbloom.cl/java/listas
atras
atras
adelante
visitar bitbloom.cl/c
adelante
atras
atras
atras
fin
```

la salida es:

```output
bitbloom.cl
bitbloom.cl/java
bitbloom.cl/java/listas
bitbloom.cl/java
bitbloom.cl
bitbloom.cl/java
bitbloom.cl/c
No hay páginas adelante
bitbloom.cl/c
bitbloom.cl/java
bitbloom.cl
inicio
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> atras = new ArrayList<>();
        ArrayList<String> adelante = new ArrayList<>();
        String actual = "inicio";
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("visitar")) {
                atras.add(actual);
                actual = sc.next();
                adelante.clear();
            } else if (orden.equals("atras")) {
                if (atras.isEmpty()) {
                    System.out.println("No hay páginas atrás");
                } else {
                    adelante.add(actual);
                    actual = atras.remove(atras.size() - 1);
                }
            } else if (adelante.isEmpty()) {
                System.out.println("No hay páginas adelante");
            } else {
                atras.add(actual);
                actual = adelante.remove(adelante.size() - 1);
            }
            System.out.println(actual);
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Las dos listas se usan como **pilas**: se agrega al final y se saca del final, así que lo último que entró es lo primero que sale. Es lo que pasa con las páginas: la última que dejaste atrás es la primera a la que vuelves. Sacar del final es barato, porque no hay que correr ningún elemento.
