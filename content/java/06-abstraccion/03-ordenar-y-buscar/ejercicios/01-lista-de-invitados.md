---
title: Lista de invitados
difficulty: facil
minutes: 8
tags:
  - Collections.sort
  - copias
summary: Completa una lista de invitados que entrega copias ordenadas sin perder el orden de llegada.
hints:
  - new ArrayList<>(nombres) crea una lista nueva con los mismos nombres. Ordena esa copia con Collections.sort y devuélvela.
  - text: alReves puede partir de ordenada() y darla vuelta con Collections.reverse.
    after: 2
tests:
  - in: Tomas Ana Martina Ignacio
    out: |
      Ordenada: [Ana, Ignacio, Martina, Tomas]
      Al revés: [Tomas, Martina, Ignacio, Ana]
      Llegaron: [Tomas, Ana, Martina, Ignacio]
  - in: Pip
    out: |
      Ordenada: [Pip]
      Al revés: [Pip]
      Llegaron: [Pip]
  - in: beto Ana Zoe carla
    hidden: true
    out: |
      Ordenada: [Ana, Zoe, beto, carla]
      Al revés: [carla, beto, Zoe, Ana]
      Llegaron: [beto, Ana, Zoe, carla]
---

El `main` ya está escrito. Completa la clase `ListaDeInvitados`, que guarda los nombres en el orden en que llegan:

- `invitar(nombre)` agrega un nombre al final;
- `ordenada()` devuelve una lista **nueva** con los nombres en orden alfabético;
- `alReves()` devuelve una lista nueva con los nombres en el orden contrario;
- `toString()` entrega los nombres en el orden de llegada, con el formato de `println` de una lista.

Ninguno de los métodos cambia el orden de llegada. Usa el orden natural de los `String`, en el que las mayúsculas van antes que las minúsculas.

Con la entrada `Tomas Ana Martina Ignacio`, la salida es:

```output
Ordenada: [Ana, Ignacio, Martina, Tomas]
Al revés: [Tomas, Martina, Ignacio, Ana]
Llegaron: [Tomas, Ana, Martina, Ignacio]
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class ListaDeInvitados {
    private ArrayList<String> nombres = new ArrayList<>();

    public void invitar(String nombre) {
    }

    public ArrayList<String> ordenada() {
        return null;
    }

    public ArrayList<String> alReves() {
        return null;
    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ListaDeInvitados lista = new ListaDeInvitados();
        while (sc.hasNext()) {
            lista.invitar(sc.next());
        }
        System.out.println("Ordenada: " + lista.ordenada());
        System.out.println("Al revés: " + lista.alReves());
        System.out.println("Llegaron: " + lista);
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class ListaDeInvitados {
    private ArrayList<String> nombres = new ArrayList<>();

    public void invitar(String nombre) {
        nombres.add(nombre);
    }

    public ArrayList<String> ordenada() {
        ArrayList<String> copia = new ArrayList<>(nombres);
        Collections.sort(copia);
        return copia;
    }

    public ArrayList<String> alReves() {
        ArrayList<String> copia = ordenada();
        Collections.reverse(copia);
        return copia;
    }

    @Override
    public String toString() {
        return nombres.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ListaDeInvitados lista = new ListaDeInvitados();
        while (sc.hasNext()) {
            lista.invitar(sc.next());
        }
        System.out.println("Ordenada: " + lista.ordenada());
        System.out.println("Al revés: " + lista.alReves());
        System.out.println("Llegaron: " + lista);
    }
}
```

<!-- explicacion -->
`Collections.sort` y `Collections.reverse` cambian la lista que reciben. Si `ordenada` ordenara `nombres` directamente, la última línea ya no mostraría el orden de llegada; por eso cada método trabaja sobre una copia. Mira el último ejemplo: `Ana` y `Zoe` quedan antes que `beto` y `carla`, porque las mayúsculas van antes que las minúsculas. Para un orden que no distinga mayúsculas existe `copia.sort(String.CASE_INSENSITIVE_ORDER)`.

<!-- pasos -->
1. Invitar agrega al final de la lista.
2. Para la ordenada, haz una copia de la lista, ordénala y entrégala.
3. Para la otra, parte de la ordenada y da vuelta la copia.
4. El texto es el de la lista original.

<!-- ojo -->
Al revés es el orden alfabético contrario, no el orden de llegada dado vuelta.

<!-- pregunta -->
```quiz
question: Llegan beto, Ana y Zoe. ¿Qué entrega ordenada()?
options:
  - "[Ana, beto, Zoe]"
  - "[Ana, Zoe, beto]"
  - "[beto, Ana, Zoe]"
answer: 1
explain: Las mayúsculas van antes que las minúsculas, así que beto queda al final.
```
