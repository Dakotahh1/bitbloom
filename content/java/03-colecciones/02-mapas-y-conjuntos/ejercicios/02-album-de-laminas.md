---
title: Álbum de láminas
difficulty: facil
minutes: 12
tags:
  - TreeSet en atributos
  - add
summary: Completa un álbum que guarda en un conjunto las láminas pegadas y en un mapa las repetidas.
hints:
  - add de un conjunto devuelve false cuando el elemento ya estaba. Con eso, pegar sabe en un solo paso si la lámina es nueva.
  - text: Si add devuelve false, suma 1 a la lámina en el mapa de repetidas con getOrDefault.
    after: 2
  - text: Para el texto de las repetidas, recorre las claves del mapa con un StringBuilder y agrega ", " antes de cada lámina menos la primera.
    after: 3
tests:
  - in: |-
      10
      3 7 3 11 1 3 7 2
    out: |
      Pegaste la 3
      Pegaste la 7
      Repetida la 3
      No existe la 11
      Pegaste la 1
      Repetida la 3
      Repetida la 7
      Pegaste la 2
      Faltan: 6
      Repetidas: 3 (x2), 7 (x1)
  - in: |-
      3
      1 2 3
    out: |
      Pegaste la 1
      Pegaste la 2
      Pegaste la 3
      ¡Álbum lleno!
      Repetidas: ninguna
  - in: |-
      2
      0 2 2 2 1 -1
    hidden: true
    out: |
      No existe la 0
      Pegaste la 2
      Repetida la 2
      Repetida la 2
      Pegaste la 1
      No existe la -1
      ¡Álbum lleno!
      Repetidas: 2 (x2)
  - in: '5'
    hidden: true
    out: |
      Faltan: 5
      Repetidas: ninguna
---

El `main` ya está escrito. Completa la clase `Album`, para un álbum con láminas numeradas desde 1 hasta un total. Las láminas pegadas se guardan en un `TreeSet` y las repetidas, con cuántas sobran de cada una, en un `TreeMap`:

- `existe(n)` dice si el número está entre 1 y el total;
- `pegar(n)` pega la lámina y devuelve `true`, o la anota como repetida y devuelve `false`;
- `faltan()` dice cuántas láminas faltan para llenar el álbum;
- `describirRepetidas()` entrega las repetidas en orden, con cuántas sobran de cada una, o `ninguna`.

El `main` lee el total y después las láminas que van saliendo, hasta que se acabe la entrada.

Con esta entrada:

```text
10
3 7 3 11 1 3 7 2
```

la salida es:

```output
Pegaste la 3
Pegaste la 7
Repetida la 3
No existe la 11
Pegaste la 1
Repetida la 3
Repetida la 7
Pegaste la 2
Faltan: 6
Repetidas: 3 (x2), 7 (x1)
```

<!-- plantilla -->
```java
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;

class Album {
    private int total;
    private TreeSet<Integer> pegadas = new TreeSet<>();
    private TreeMap<Integer, Integer> repetidas = new TreeMap<>();

    public Album(int total) {
        this.total = total;
    }

    public boolean existe(int n) {
        return false;
    }

    public boolean pegar(int n) {
        return false;
    }

    public int faltan() {
        return 0;
    }

    public String describirRepetidas() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Album album = new Album(sc.nextInt());
        while (sc.hasNextInt()) {
            int n = sc.nextInt();
            if (!album.existe(n)) {
                System.out.println("No existe la " + n);
            } else if (album.pegar(n)) {
                System.out.println("Pegaste la " + n);
            } else {
                System.out.println("Repetida la " + n);
            }
        }
        if (album.faltan() == 0) {
            System.out.println("¡Álbum lleno!");
        } else {
            System.out.println("Faltan: " + album.faltan());
        }
        System.out.println("Repetidas: " + album.describirRepetidas());
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;

class Album {
    private int total;
    private TreeSet<Integer> pegadas = new TreeSet<>();
    private TreeMap<Integer, Integer> repetidas = new TreeMap<>();

    public Album(int total) {
        this.total = total;
    }

    public boolean existe(int n) {
        return n >= 1 && n <= total;
    }

    public boolean pegar(int n) {
        if (pegadas.add(n)) {
            return true;
        }
        repetidas.put(n, repetidas.getOrDefault(n, 0) + 1);
        return false;
    }

    public int faltan() {
        return total - pegadas.size();
    }

    public String describirRepetidas() {
        if (repetidas.isEmpty()) {
            return "ninguna";
        }
        StringBuilder sb = new StringBuilder();
        for (int n : repetidas.keySet()) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(n).append(" (x").append(repetidas.get(n)).append(")");
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Album album = new Album(sc.nextInt());
        while (sc.hasNextInt()) {
            int n = sc.nextInt();
            if (!album.existe(n)) {
                System.out.println("No existe la " + n);
            } else if (album.pegar(n)) {
                System.out.println("Pegaste la " + n);
            } else {
                System.out.println("Repetida la " + n);
            }
        }
        if (album.faltan() == 0) {
            System.out.println("¡Álbum lleno!");
        } else {
            System.out.println("Faltan: " + album.faltan());
        }
        System.out.println("Repetidas: " + album.describirRepetidas());
    }
}
```

<!-- explicacion -->
El conjunto hace dos trabajos a la vez: no guarda una lámina dos veces, y su `add` avisa si ya estaba. Por eso `faltan` es solo una resta: el tamaño del conjunto es la cantidad de láminas distintas pegadas. El mapa de repetidas es un `TreeMap` para que `describirRepetidas` las entregue de menor a mayor sin ordenar nada.

<!-- pasos -->
1. Una lámina existe si su número está entre 1 y el total.
2. Al pegar, agrégala al conjunto, que te responde si era nueva.
3. Si no era nueva, suma uno a sus repetidas en el mapa.
4. Faltan el total menos las que están pegadas.
5. Para describir las repetidas, recorre el mapa y junta cada número con cuántas sobran.

<!-- ojo -->
Se cuentan las que sobran: si la 3 salió tres veces, sobran dos.

<!-- pregunta -->
```quiz
question: El álbum tiene 10 láminas y salen la 3, la 7, la 3 y la 11. ¿Cuántas faltan?
options:
  - "6"
  - "7"
  - "8"
answer: 2
explain: Solo pegaste la 3 y la 7. La otra 3 es repetida y la 11 no existe.
```
