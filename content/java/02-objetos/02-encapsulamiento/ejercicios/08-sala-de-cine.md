---
title: Sala de cine
difficulty: dificil
minutes: 20
tags:
  - matrices en atributos
  - toString
summary: Reserva asientos con nombres como B3 y dibuja el mapa de la sala.
hints:
  - La sala guarda un boolean[][] privado. La fila del asiento es su letra menos 'A', y la columna es el número menos 1.
  - text: Un método private que convierte el nombre a fila y columna, y otro que revisa si existe, evitan repetir código en reservar y liberar.
    after: 2
  - text: Un asiento existe si su letra está entre A y la última fila, y su número entre 1 y la cantidad de columnas.
    after: 3
tests:
  - in: |-
      3 4
      reservar B3
      reservar B3
      reservar A1
      reservar D1
      liberar A1
      liberar C2
      reservar C4
      fin
    out: |
      Reservado B3
      Ocupado B3
      Reservado A1
      No existe D1
      Liberado A1
      Ya estaba libre C2
      Reservado C4
      A OOOO
      B OOXO
      C OOOX
      Libres: 10
  - in: |-
      1 1
      fin
    out: |
      A O
      Libres: 1
  - in: |-
      2 5
      reservar A5
      reservar B1
      reservar A6
      reservar B1
      liberar B1
      reservar B2
      fin
    hidden: true
    out: |
      Reservado A5
      Reservado B1
      No existe A6
      Ocupado B1
      Liberado B1
      Reservado B2
      A OOOOX
      B OXOOO
      Libres: 8
---

Escribe una clase `Sala` con una cantidad de filas, que se nombran con letras desde la `A`, y de columnas, numeradas desde 1. Los asientos se nombran con la fila y el número, como `B3`. La sala sabe reservar y liberar asientos, cuántos quedan libres, y se dibuja con su `toString`: una línea por fila, con la letra, un espacio y una `O` por asiento libre o una `X` por asiento ocupado.

Lee las filas y las columnas, y después órdenes hasta `fin`:

- `reservar asiento`: muestra `Reservado` y el asiento, o `Ocupado` y el asiento.
- `liberar asiento`: muestra `Liberado` y el asiento, o `Ya estaba libre` y el asiento.

Si el asiento no existe, muestra `No existe` y el asiento. Al final, muestra el mapa y cuántos asientos quedan libres.

Con esta entrada:

```text
3 4
reservar B3
reservar B3
reservar A1
reservar D1
liberar A1
liberar C2
reservar C4
fin
```

la salida es:

```output
Reservado B3
Ocupado B3
Reservado A1
No existe D1
Liberado A1
Ya estaba libre C2
Reservado C4
A OOOO
B OOXO
C OOOX
Libres: 10
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Sala {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Sala {
    private boolean[][] ocupado;

    public Sala(int filas, int columnas) {
        ocupado = new boolean[filas][columnas];
    }

    private int fila(String asiento) {
        return asiento.charAt(0) - 'A';
    }

    private int columna(String asiento) {
        return Integer.parseInt(asiento.substring(1)) - 1;
    }

    public boolean existe(String asiento) {
        int f = fila(asiento);
        int c = columna(asiento);
        return f >= 0 && f < ocupado.length && c >= 0 && c < ocupado[0].length;
    }

    public boolean estaOcupado(String asiento) {
        return ocupado[fila(asiento)][columna(asiento)];
    }

    public void reservar(String asiento) {
        ocupado[fila(asiento)][columna(asiento)] = true;
    }

    public void liberar(String asiento) {
        ocupado[fila(asiento)][columna(asiento)] = false;
    }

    public int libres() {
        int libres = 0;
        for (boolean[] fila : ocupado) {
            for (boolean x : fila) {
                if (!x) {
                    libres++;
                }
            }
        }
        return libres;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (int f = 0; f < ocupado.length; f++) {
            sb.append((char) ('A' + f)).append(' ');
            for (int c = 0; c < ocupado[f].length; c++) {
                sb.append(ocupado[f][c] ? 'X' : 'O');
            }
            if (f < ocupado.length - 1) {
                sb.append('\n');
            }
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Sala sala = new Sala(sc.nextInt(), sc.nextInt());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String asiento = sc.next();
            if (!sala.existe(asiento)) {
                System.out.println("No existe " + asiento);
            } else if (orden.equals("reservar")) {
                if (sala.estaOcupado(asiento)) {
                    System.out.println("Ocupado " + asiento);
                } else {
                    sala.reservar(asiento);
                    System.out.println("Reservado " + asiento);
                }
            } else if (sala.estaOcupado(asiento)) {
                sala.liberar(asiento);
                System.out.println("Liberado " + asiento);
            } else {
                System.out.println("Ya estaba libre " + asiento);
            }
            orden = sc.next();
        }
        System.out.println(sala);
        System.out.println("Libres: " + sala.libres());
    }
}
```

<!-- explicacion -->
Desde afuera, los asientos se nombran como en la boletería, `B3`. Por dentro son una fila y una columna desde 0, y los métodos privados `fila` y `columna` hacen la traducción en un solo lugar. El `main` nunca ve la matriz. `(char) ('A' + f)` hace el camino inverso para dibujar la letra de cada fila.

<!-- pasos -->
1. Guarda una matriz que diga si cada asiento está ocupado. Al comienzo ninguno lo está.
2. Traduce el nombre: la letra da la fila, contada desde la A, y el número menos uno da la columna.
3. Revisa si el asiento existe y después si está ocupado.
4. Reserva o libera solo si corresponde, y muestra el mensaje.
5. Arma el mapa fila por fila: la letra, un espacio y un signo por asiento.

<!-- ojo -->
El número puede tener más de una cifra: es todo lo que sigue a la letra.

<!-- pregunta -->
```quiz
question: ¿En qué posición de la matriz queda el asiento B3?
options:
  - Fila 2, columna 3
  - Fila 1, columna 2
  - Fila 1, columna 3
answer: 1
explain: La A es la fila 0 y el asiento 1 es la columna 0.
```
