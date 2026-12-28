---
title: Reserva de asientos
difficulty: media
minutes: 18
tags:
  - excepciones propias
  - matrices
summary: Reserva y cancela asientos, validando cada código antes de usar la matriz.
hints:
  - Un método posicion(String codigo) devuelve la fila y la columna en un int[], o lanza ReservaException. La fila es codigo.charAt(0) - 'A', y la columna sale de parseInt del resto, menos 1.
  - text: Revisa los rangos con un if antes de usar la matriz. Un índice fuera de ella no es un dato malo, es un error del programa.
    after: 2
  - text: Si parseInt falla, atrapa el NumberFormatException dentro de posicion y lanza la ReservaException.
    after: 3
tests:
  - in: |-
      reservar B4
      reservar A1
      reservar B4
      reservar E2
      reservar C9
      cancelar A1
      cancelar A1
      reservar Dx
      mapa
    out: |
      Reservado B4
      Reservado A1
      Error: B4 ya está reservado
      Error: E2 no existe
      Error: C9 no existe
      Cancelado A1
      Error: A1 no está reservado
      Error: Dx no existe
        123456
      A ......
      B ...X..
      C ......
      D ......
  - in: mapa
    out: |2
        123456
      A ......
      B ......
      C ......
      D ......
  - in: |-
      reservar D6
      reservar A0
      reservar d1
      reservar D
      cancelar D6
      reservar D6
      mapa
    hidden: true
    out: |
      Reservado D6
      Error: A0 no existe
      Error: d1 no existe
      Error: D no existe
      Cancelado D6
      Reservado D6
        123456
      A ......
      B ......
      C ......
      D .....X
---

Una sala pequeña tiene 4 filas, de la `A` a la `D`, y 6 asientos por fila, del 1 al 6. Escribe una clase `Sala` con una matriz de asientos y una excepción propia `ReservaException`. Lee órdenes hasta que se acabe la entrada:

- `reservar código`: muestra `Reservado código`. Si el asiento ya estaba reservado, el error es `código ya está reservado`.
- `cancelar código`: muestra `Cancelado código`. Si el asiento no estaba reservado, el error es `código no está reservado`.
- `mapa`: muestra la sala, con `.` en los asientos libres y `X` en los reservados.

Si el código no corresponde a un asiento de la sala, el error es `código no existe`. Cada error se muestra después de `Error: `.

Con esta entrada:

```text
reservar B4
reservar A1
reservar B4
reservar E2
reservar C9
cancelar A1
cancelar A1
reservar Dx
mapa
```

la salida es:

```output
Reservado B4
Reservado A1
Error: B4 ya está reservado
Error: E2 no existe
Error: C9 no existe
Cancelado A1
Error: A1 no está reservado
Error: Dx no existe
  123456
A ......
B ...X..
C ......
D ......
```

<!-- solucion -->
```java
import java.util.Scanner;

class ReservaException extends Exception {
    public ReservaException(String mensaje) {
        super(mensaje);
    }
}

class Sala {
    private boolean[][] ocupado = new boolean[4][6];

    private int[] posicion(String codigo) throws ReservaException {
        int fila = codigo.charAt(0) - 'A';
        int columna;
        try {
            columna = Integer.parseInt(codigo.substring(1)) - 1;
        } catch (NumberFormatException e) {
            throw new ReservaException(codigo + " no existe");
        }
        if (fila < 0 || fila >= ocupado.length || columna < 0 || columna >= ocupado[0].length) {
            throw new ReservaException(codigo + " no existe");
        }
        return new int[] {fila, columna};
    }

    public void reservar(String codigo) throws ReservaException {
        int[] p = posicion(codigo);
        if (ocupado[p[0]][p[1]]) {
            throw new ReservaException(codigo + " ya está reservado");
        }
        ocupado[p[0]][p[1]] = true;
    }

    public void cancelar(String codigo) throws ReservaException {
        int[] p = posicion(codigo);
        if (!ocupado[p[0]][p[1]]) {
            throw new ReservaException(codigo + " no está reservado");
        }
        ocupado[p[0]][p[1]] = false;
    }

    public void mostrar() {
        System.out.println("  123456");
        for (int f = 0; f < ocupado.length; f++) {
            StringBuilder linea = new StringBuilder();
            linea.append((char) ('A' + f)).append(' ');
            for (boolean x : ocupado[f]) {
                linea.append(x ? 'X' : '.');
            }
            System.out.println(linea);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Sala sala = new Sala();
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("mapa")) {
                sala.mostrar();
                continue;
            }
            String codigo = sc.next();
            try {
                if (orden.equals("reservar")) {
                    sala.reservar(codigo);
                    System.out.println("Reservado " + codigo);
                } else {
                    sala.cancelar(codigo);
                    System.out.println("Cancelado " + codigo);
                }
            } catch (ReservaException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }
}
```

<!-- explicacion -->
`posicion` revisa el código entero antes de tocar la matriz, y es el único lugar que sabe convertir un código en índices; `reservar` y `cancelar` la reutilizan. Con un código como `E2`, la fila 4 no existe: si se usara la matriz sin revisar, Java lanzaría un `ArrayIndexOutOfBoundsException`, que señala un error del programa y no debe usarse como forma de validar.

<!-- pasos -->
1. La sala guarda una matriz de 4 por 6 que dice qué está ocupado.
2. Escribe un método que convierta el código en fila y columna, o lance el error si no existe.
3. La fila sale de la letra y la columna, del número menos uno.
4. Reservar y cancelar lo usan, revisan cómo está el asiento y lo cambian.
5. El mapa muestra los números arriba, y cada fila con su letra.
6. El programa atrapa el error y lo muestra.

<!-- ojo -->
Después de la letra puede venir algo que no es un número, como en Dx.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con «reservar B0»?
options:
  - Reservado B0
  - "Error: B0 ya está reservado"
  - "Error: B0 no existe"
answer: 2
explain: Los asientos van del 1 al 6.
```
