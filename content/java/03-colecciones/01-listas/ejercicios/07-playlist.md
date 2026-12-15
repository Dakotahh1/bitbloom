---
title: Lista de reproducción
difficulty: dificil
minutes: 18
tags:
  - listas de objetos
  - set
summary: Agrega, quita y reordena canciones, y calcula la duración total.
hints:
  - Canción guarda título y duración en segundos. La lista guarda un ArrayList<Cancion> privado.
  - text: 'Para subir la canción de la posición i, intercámbiala con la de i - 1: guarda una en una variable y usa set dos veces.'
    after: 2
  - text: La duración total se muestra como minutos y segundos con String.format("%d:%02d", total / 60, total % 60).
    after: 3
tests:
  - in: |-
      agregar Intro 95
      agregar Tormenta 241
      agregar Calma 188
      subir 3
      mostrar
      quitar 1
      bajar 1
      subir 1
      mostrar
      fin
    out: |
      1. Intro 1:35
      2. Calma 3:08
      3. Tormenta 4:01
      Total: 8:44
      Posición inválida
      1. Tormenta 4:01
      2. Calma 3:08
      Total: 7:09
  - in: |-
      mostrar
      fin
    out: |
      Lista vacía
  - in: |-
      agregar A 60
      agregar B 61
      quitar 5
      bajar 2
      subir 2
      agregar C 3539
      mostrar
      fin
    hidden: true
    out: |
      Posición inválida
      Posición inválida
      1. B 1:01
      2. A 1:00
      3. C 58:59
      Total: 61:00
---

Escribe una clase `Cancion`, con título de una palabra y duración en segundos, y una clase `Playlist` que guarde las canciones en una lista. Las posiciones se cuentan desde 1. Lee órdenes hasta `fin`:

- `agregar título segundos`: agrega la canción al final.
- `quitar n`: quita la canción en la posición `n`.
- `subir n`: intercambia la canción en la posición `n` con la anterior.
- `bajar n`: intercambia la canción en la posición `n` con la siguiente.
- `mostrar`: muestra cada canción como `n. título m:ss` y, al final, `Total: m:ss`. Si está vacía, muestra `Lista vacía`.

Si una orden no se puede hacer porque la posición no existe, o porque no hay una canción anterior o siguiente, muestra `Posición inválida`.

Con esta entrada:

```text
agregar Intro 95
agregar Tormenta 241
agregar Calma 188
subir 3
mostrar
quitar 1
bajar 1
subir 1
mostrar
fin
```

la salida es:

```output
1. Intro 1:35
2. Calma 3:08
3. Tormenta 4:01
Total: 8:44
Posición inválida
1. Tormenta 4:01
2. Calma 3:08
Total: 7:09
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Cancion {

}

class Playlist {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Cancion {
    private String titulo;
    private int segundos;

    public Cancion(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    public int getSegundos() {
        return segundos;
    }

    public static String tiempo(int segundos) {
        return String.format("%d:%02d", segundos / 60, segundos % 60);
    }

    @Override
    public String toString() {
        return titulo + " " + tiempo(segundos);
    }
}

class Playlist {
    private ArrayList<Cancion> canciones = new ArrayList<>();

    public void agregar(Cancion c) {
        canciones.add(c);
    }

    private boolean existe(int n) {
        return n >= 1 && n <= canciones.size();
    }

    public boolean quitar(int n) {
        if (!existe(n)) {
            return false;
        }
        canciones.remove(n - 1);
        return true;
    }

    // Intercambia las posiciones a y b, contadas desde 1.
    private boolean intercambiar(int a, int b) {
        if (!existe(a) || !existe(b)) {
            return false;
        }
        Cancion aux = canciones.get(a - 1);
        canciones.set(a - 1, canciones.get(b - 1));
        canciones.set(b - 1, aux);
        return true;
    }

    public boolean subir(int n) {
        return intercambiar(n, n - 1);
    }

    public boolean bajar(int n) {
        return intercambiar(n, n + 1);
    }

    @Override
    public String toString() {
        if (canciones.isEmpty()) {
            return "Lista vacía";
        }
        StringBuilder sb = new StringBuilder();
        int total = 0;
        for (int i = 0; i < canciones.size(); i++) {
            sb.append(i + 1).append(". ").append(canciones.get(i)).append('\n');
            total += canciones.get(i).getSegundos();
        }
        sb.append("Total: ").append(Cancion.tiempo(total));
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Playlist p = new Playlist();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            boolean ok = true;
            if (orden.equals("agregar")) {
                p.agregar(new Cancion(sc.next(), sc.nextInt()));
            } else if (orden.equals("quitar")) {
                ok = p.quitar(sc.nextInt());
            } else if (orden.equals("subir")) {
                ok = p.subir(sc.nextInt());
            } else if (orden.equals("bajar")) {
                ok = p.bajar(sc.nextInt());
            } else {
                System.out.println(p);
            }
            if (!ok) {
                System.out.println("Posición inválida");
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Subir y bajar son el mismo intercambio con distinto vecino, así que los dos usan `intercambiar`, que además revisa las posiciones. Desde afuera se cuenta desde 1, como lo haría una persona, y solo `Playlist` sabe que por dentro la lista parte en 0. Java también tiene `Collections.swap(lista, i, j)`, que intercambia dos posiciones en una línea.
