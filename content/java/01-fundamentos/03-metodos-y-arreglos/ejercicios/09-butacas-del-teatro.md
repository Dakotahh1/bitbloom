---
title: Butacas del teatro
difficulty: media
minutes: 15
tags:
  - matrices
  - filas de distinto largo
  - split
summary: Guarda una sala con filas de distinto largo y busca dónde cabe el grupo más grande.
hints:
  - new int[filas][] crea la sala sin darle tamaño a las filas. Cada fila se crea al leer su línea, cuando ya sabes cuántas butacas tiene.
  - text: 'Para llenar una fila: String[] partes = lector.readLine().split(" "), y después sala[f] = new int[partes.length].'
    after: 2
  - text: En mayorGrupo lleva dos contadores. Uno cuenta las butacas libres seguidas y vuelve a 0 en cada ocupada; el otro recuerda el máximo.
    after: 3
tests:
  - in: |-
      3
      1 0 0 1
      0 0 0 1 0 1
      1 1
    out: |
      Fila 1: 2 libres de 4
      Fila 2: 4 libres de 6
      Fila 3: 0 libres de 2
      Grupo más grande: 3 en la fila 2
  - in: |-
      1
      0 0 0 0 0
    out: |
      Fila 1: 5 libres de 5
      Grupo más grande: 5 en la fila 1
  - in: |-
      2
      1 1 1
      1
    hidden: true
    out: |
      Fila 1: 0 libres de 3
      Fila 2: 0 libres de 1
      Sala llena
  - in: |-
      4
      0 1 0
      1 0 0
      0 0 1 1 0 0
      0
    hidden: true
    out: |
      Fila 1: 2 libres de 3
      Fila 2: 2 libres de 3
      Fila 3: 4 libres de 6
      Fila 4: 1 libres de 1
      Grupo más grande: 2 en la fila 2
---

En un teatro antiguo cada fila tiene una cantidad distinta de butacas. La sala se guarda en una matriz `int[][]`, con una fila por cada fila de butacas: `0` es una butaca libre y `1` una ocupada. El `main` ya está escrito. Completa los dos métodos:

- `leerSala(BufferedReader lector, int filas)` lee una línea por fila, con los números separados por un espacio, y devuelve la matriz. Cada fila debe medir justo lo que mide su línea;
- `mayorGrupo(int[] fila)` devuelve cuántas butacas libres seguidas tiene, como máximo, esa fila.

Si dos filas empatan, el `main` se queda con la primera.

Con esta entrada:

```text
3
1 0 0 1
0 0 0 1 0 1
1 1
```

la salida es:

```output
Fila 1: 2 libres de 4
Fila 2: 4 libres de 6
Fila 3: 0 libres de 2
Grupo más grande: 3 en la fila 2
```

<!-- plantilla -->
```java
import java.io.*;

public class Main {
    static int[][] leerSala(BufferedReader lector, int filas) throws IOException {
        return null;
    }

    static int mayorGrupo(int[] fila) {
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int filas = Integer.parseInt(lector.readLine());
        int[][] sala = leerSala(lector, filas);
        int mejor = 0;
        int filaMejor = 0;
        for (int f = 0; f < sala.length; f++) {
            int libres = 0;
            for (int butaca : sala[f]) {
                if (butaca == 0) {
                    libres++;
                }
            }
            System.out.println("Fila " + (f + 1) + ": " + libres + " libres de " + sala[f].length);
            int grupo = mayorGrupo(sala[f]);
            if (grupo > mejor) {
                mejor = grupo;
                filaMejor = f + 1;
            }
        }
        if (mejor == 0) {
            System.out.println("Sala llena");
        } else {
            System.out.println("Grupo más grande: " + mejor + " en la fila " + filaMejor);
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    static int[][] leerSala(BufferedReader lector, int filas) throws IOException {
        int[][] sala = new int[filas][];
        for (int f = 0; f < filas; f++) {
            String[] partes = lector.readLine().split(" ");
            sala[f] = new int[partes.length];
            for (int c = 0; c < partes.length; c++) {
                sala[f][c] = Integer.parseInt(partes[c]);
            }
        }
        return sala;
    }

    static int mayorGrupo(int[] fila) {
        int seguidas = 0;
        int mayor = 0;
        for (int butaca : fila) {
            if (butaca == 0) {
                seguidas++;
                mayor = Math.max(mayor, seguidas);
            } else {
                seguidas = 0;
            }
        }
        return mayor;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int filas = Integer.parseInt(lector.readLine());
        int[][] sala = leerSala(lector, filas);
        int mejor = 0;
        int filaMejor = 0;
        for (int f = 0; f < sala.length; f++) {
            int libres = 0;
            for (int butaca : sala[f]) {
                if (butaca == 0) {
                    libres++;
                }
            }
            System.out.println("Fila " + (f + 1) + ": " + libres + " libres de " + sala[f].length);
            int grupo = mayorGrupo(sala[f]);
            if (grupo > mejor) {
                mejor = grupo;
                filaMejor = f + 1;
            }
        }
        if (mejor == 0) {
            System.out.println("Sala llena");
        } else {
            System.out.println("Grupo más grande: " + mejor + " en la fila " + filaMejor);
        }
    }
}
```

<!-- explicacion -->
En Java una matriz es un arreglo de arreglos, así que cada fila se crea por separado y con su propio largo. En C, `int sala[3][6]` reserva un rectángulo completo, y para tener filas de distinto largo necesitarías punteros y `malloc`. `mayorGrupo` recibe una sola fila: como `sala[f]` ya es un `int[]`, se puede pasar tal cual. El método que lee también lleva `throws IOException`, porque usa `readLine`.

<!-- pasos -->
1. Para leer la sala, crea primero solo el arreglo de filas.
2. Corta cada línea en sus números y crea esa fila con esa cantidad de butacas.
3. Para el grupo mayor, cuenta las libres seguidas mientras recorres la fila.
4. Cada vez que la cuenta crece, revisa si es la mayor hasta ahora.
5. Al encontrar una ocupada, la cuenta vuelve a cero.

<!-- ojo -->
Las filas no miden lo mismo: cada una se crea recién al leer su línea.

<!-- pregunta -->
```quiz
question: ¿De cuántas butacas es el grupo libre más grande en 0 0 1 0 0 0 1 0?
options:
  - "6"
  - "3"
  - "2"
answer: 1
explain: Hay 6 libres en total, pero seguidas son 3 como máximo.
```
