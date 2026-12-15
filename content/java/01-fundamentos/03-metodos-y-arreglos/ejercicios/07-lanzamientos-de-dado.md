---
title: Lanzamientos de dado
difficulty: dificil
minutes: 15
tags:
  - arreglos
  - contadores
summary: Cuenta los resultados de un dado y dibuja un histograma.
hints:
  - Un arreglo de 7 contadores te deja usar el resultado como posición, del 1 al 6, sin restar nada.
  - text: Por cada lanzamiento, suma 1 en su posición con cuentas[dado]++. Después, por cada cara, muestra tantos asteriscos como su cuenta.
    after: 2
  - text: Para la cara más frecuente, cambia de candidata solo cuando una cuenta es mayor, no mayor o igual. Así, en un empate gana la más chica.
    after: 3
tests:
  - in: |-
      10
      1 3 3 6 2 3 6 1 3 5
    out: |
      1 |**
      2 |*
      3 |****
      4 |
      5 |*
      6 |**
      Más frecuente: 3
  - in: |-
      3
      4 4 2
    out: |
      1 |
      2 |*
      3 |
      4 |**
      5 |
      6 |
      Más frecuente: 4
  - in: |-
      6
      6 5 4 3 2 1
    hidden: true
    out: |
      1 |*
      2 |*
      3 |*
      4 |*
      5 |*
      6 |*
      Más frecuente: 1
  - in: |-
      1
      6
    hidden: true
    out: |
      1 |
      2 |
      3 |
      4 |
      5 |
      6 |*
      Más frecuente: 6
---

Lee un entero `n` y después los resultados de `n` lanzamientos de un dado, números del 1 al 6. Muestra un histograma: una línea por cara, del 1 al 6, con el número, un espacio, una barra y un asterisco por cada vez que salió. Al final, muestra la cara más frecuente; si hay empate, la más chica.

Con esta entrada:

```text
10
1 3 3 6 2 3 6 1 3 5
```

la salida es:

```output
1 |**
2 |*
3 |****
4 |
5 |*
6 |**
Más frecuente: 3
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] cuentas = new int[7];
        for (int i = 0; i < n; i++) {
            int dado = sc.nextInt();
            cuentas[dado]++;
        }
        int masFrecuente = 1;
        for (int cara = 1; cara <= 6; cara++) {
            StringBuilder barra = new StringBuilder();
            for (int k = 0; k < cuentas[cara]; k++) {
                barra.append('*');
            }
            System.out.println(cara + " |" + barra);
            if (cuentas[cara] > cuentas[masFrecuente]) {
                masFrecuente = cara;
            }
        }
        System.out.println("Más frecuente: " + masFrecuente);
    }
}
```

<!-- explicacion -->
Usar el resultado del dado como posición es el truco central: no hace falta un `switch` con seis casos. La posición 0 queda sin usar, y a cambio el código se lee directo. También podrías usar `new int[6]` y `cuentas[dado - 1]++`.
