---
title: Búsqueda binaria paso a paso
difficulty: media
minutes: 12
tags:
  - búsqueda binaria
summary: Muestra las posiciones que revisa una búsqueda binaria.
hints:
  - Usa la búsqueda de la lección, con ini, fin y medio = (ini + fin) / 2, y muestra cada medio que revisas.
  - text: Cuenta los pasos en una variable que sube en cada vuelta del ciclo.
    after: 2
tests:
  - in: |-
      10
      3 8 15 21 30 42 57 64 79 90
      64
    out: |
      Reviso la posición 4: 30
      Reviso la posición 7: 64
      Encontrado en la posición 7, en 2 pasos
  - in: |-
      10
      3 8 15 21 30 42 57 64 79 90
      10
    out: |
      Reviso la posición 4: 30
      Reviso la posición 1: 8
      Reviso la posición 2: 15
      No está, después de 3 pasos
  - in: |-
      1
      5
      5
    hidden: true
    out: |
      Reviso la posición 0: 5
      Encontrado en la posición 0, en 1 paso
  - in: |-
      7
      1 2 3 4 5 6 7
      1
    hidden: true
    out: |
      Reviso la posición 3: 4
      Reviso la posición 1: 2
      Reviso la posición 0: 1
      Encontrado en la posición 0, en 3 pasos
---

Lee un entero `n`, después `n` números ordenados de menor a mayor y al final el número que buscas. Haz una búsqueda binaria y, por cada paso, muestra la posición del medio que revisaste y el valor que tiene. Al final, muestra si lo encontraste y en cuántos pasos.

Con esta entrada:

```text
10
3 8 15 21 30 42 57 64 79 90
64
```

la salida es:

```output
Reviso la posición 4: 30
Reviso la posición 7: 64
Encontrado en la posición 7, en 2 pasos
```

Si no está, la última línea es como `No está, después de 3 pasos`.

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = sc.nextInt();
        }
        int x = sc.nextInt();
        int ini = 0;
        int fin = n - 1;
        int pasos = 0;
        int encontrado = -1;
        while (ini <= fin && encontrado == -1) {
            int medio = (ini + fin) / 2;
            pasos++;
            System.out.println("Reviso la posición " + medio + ": " + v[medio]);
            if (v[medio] == x) {
                encontrado = medio;
            } else if (v[medio] < x) {
                ini = medio + 1;
            } else {
                fin = medio - 1;
            }
        }
        if (encontrado == -1) {
            System.out.println("No está, después de " + pasos + (pasos == 1 ? " paso" : " pasos"));
        } else {
            System.out.println("Encontrado en la posición " + encontrado + ", en " + pasos + (pasos == 1 ? " paso" : " pasos"));
        }
    }
}
```

<!-- explicacion -->
En el segundo ejemplo, el 10 no está, y bastan tres preguntas para saberlo entre diez números. La condición `encontrado == -1` detiene el ciclo apenas aparece el número, igual que el `return` de la lección.
