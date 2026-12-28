---
title: Canciones por duración
difficulty: facil
minutes: 12
tags:
  - Comparable
  - compareTo
summary: Completa una clase Cancion comparable por duración y ordena una lista de canciones.
hints:
  - compareTo devuelve un negativo si esta canción va antes que la otra. Integer.compare(segundos, otra.segundos) lo entrega para la duración.
  - text: Si las dos duran lo mismo, devuelve titulo.compareTo(otra.titulo).
    after: 2
  - text: formato puede usar String.format("%d:%02d", segundos / 60, segundos % 60).
    after: 3
tests:
  - in: |-
      Valparaiso 3:41
      Lunes 2:58
      Tren 4:05
      Pip 2:58
    out: |
      1. Lunes (2:58)
      2. Pip (2:58)
      3. Valparaiso (3:41)
      4. Tren (4:05)
      Total: 13:42
  - in: Solo 0:59
    out: |
      1. Solo (0:59)
      Total: 0:59
  - in: |-
      Zeta 10:00
      alfa 1:05
      Beta 1:05
      Gama 0:07
    hidden: true
    out: |
      1. Gama (0:07)
      2. Beta (1:05)
      3. alfa (1:05)
      4. Zeta (10:00)
      Total: 12:17
---

El `main` ya está escrito. Completa la clase `Cancion`, que implementa `Comparable<Cancion>`:

- `compareTo(otra)` ordena de la canción más corta a la más larga, y si duran lo mismo, por título, con el `compareTo` de `String`;
- `formato(segundos)`, un método `static`, escribe una duración como `minutos:segundos`, con dos cifras para los segundos;
- `toString()` entrega el título y la duración entre paréntesis.

El `main` lee canciones, un título de una palabra y su duración, hasta que se acabe la entrada. Las ordena con `Collections.sort`, las muestra numeradas y al final muestra la duración total.

Con esta entrada:

```text
Valparaiso 3:41
Lunes 2:58
Tren 4:05
Pip 2:58
```

la salida es:

```output
1. Lunes (2:58)
2. Pip (2:58)
3. Valparaiso (3:41)
4. Tren (4:05)
Total: 13:42
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Cancion implements Comparable<Cancion> {
    private String titulo;
    private int segundos;

    public Cancion(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    public int getSegundos() {
        return segundos;
    }

    public static String formato(int segundos) {
        return "";
    }

    @Override
    public int compareTo(Cancion otra) {
        return 0;
    }

    @Override
    public String toString() {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Cancion> canciones = new ArrayList<>();
        while (sc.hasNext()) {
            String titulo = sc.next();
            String[] partes = sc.next().split(":");
            int segundos = Integer.parseInt(partes[0]) * 60 + Integer.parseInt(partes[1]);
            canciones.add(new Cancion(titulo, segundos));
        }
        Collections.sort(canciones);
        int total = 0;
        for (int i = 0; i < canciones.size(); i++) {
            System.out.println((i + 1) + ". " + canciones.get(i));
            total += canciones.get(i).getSegundos();
        }
        System.out.println("Total: " + Cancion.formato(total));
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Cancion implements Comparable<Cancion> {
    private String titulo;
    private int segundos;

    public Cancion(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    public int getSegundos() {
        return segundos;
    }

    public static String formato(int segundos) {
        return String.format("%d:%02d", segundos / 60, segundos % 60);
    }

    @Override
    public int compareTo(Cancion otra) {
        if (segundos != otra.segundos) {
            return Integer.compare(segundos, otra.segundos);
        }
        return titulo.compareTo(otra.titulo);
    }

    @Override
    public String toString() {
        return titulo + " (" + formato(segundos) + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Cancion> canciones = new ArrayList<>();
        while (sc.hasNext()) {
            String titulo = sc.next();
            String[] partes = sc.next().split(":");
            int segundos = Integer.parseInt(partes[0]) * 60 + Integer.parseInt(partes[1]);
            canciones.add(new Cancion(titulo, segundos));
        }
        Collections.sort(canciones);
        int total = 0;
        for (int i = 0; i < canciones.size(); i++) {
            System.out.println((i + 1) + ". " + canciones.get(i));
            total += canciones.get(i).getSegundos();
        }
        System.out.println("Total: " + Cancion.formato(total));
    }
}
```

<!-- explicacion -->
`Collections.sort` no sabe nada de canciones: le pregunta a cada par con `compareTo` cuál va primero. Por eso basta con que `Cancion` cumpla `Comparable` para que se ordene sola. `formato` es `static` porque no usa los datos de una canción en particular: el `main` lo llama con el nombre de la clase, `Cancion.formato(total)`, y `toString` lo usa con la duración de la canción.

<!-- pasos -->
1. Al comparar, si duran distinto decide la duración.
2. Si duran lo mismo decide el título, con el compareTo de los textos.
3. El formato separa los segundos en minutos y en los que sobran, siempre con dos cifras.
4. El texto junta el título con la duración, usando ese formato.

<!-- ojo -->
El formato es static porque también sirve para el total, que no es de ninguna canción.

<!-- pregunta -->
```quiz
question: Se ordenan Rio (3:05), Sol (2:59) y Mar (3:05). ¿Cómo quedan?
options:
  - Sol, Rio, Mar
  - Sol, Mar, Rio
  - Mar, Rio, Sol
answer: 1
explain: Primero la más corta. Las dos que duran lo mismo van por título.
```
