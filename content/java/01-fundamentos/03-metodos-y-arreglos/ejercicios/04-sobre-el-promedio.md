---
title: Sobre el promedio
difficulty: media
minutes: 10
tags:
  - arreglos
  - métodos
summary: Muestra el promedio y los puntajes que lo superan.
hints:
  - Necesitas recorrer los puntajes dos veces, una para el promedio y otra para comparar, así que guárdalos en un arreglo.
  - text: 'Para que el promedio tenga decimales, divide la suma entre n convertida: (double) suma / n.'
    after: 2
  - text: Usa un boolean para saber si mostraste al menos un puntaje; si no, muestra ninguno.
    after: 3
tests:
  - in: |-
      5
      4 7 5 6 3
    out: |
      Promedio: 5.00
      Sobre el promedio: 7 6
  - in: |-
      3
      5 5 5
    out: |
      Promedio: 5.00
      Sobre el promedio: ninguno
  - in: |-
      4
      10 20 30 41
    hidden: true
    out: |
      Promedio: 25.25
      Sobre el promedio: 30 41
  - in: |-
      2
      0 100
    hidden: true
    out: |
      Promedio: 50.00
      Sobre el promedio: 100
---

Lee un entero `n` y después `n` puntajes enteros. Muestra el promedio con dos decimales y, en la línea siguiente, los puntajes que están sobre el promedio, en el orden en que llegaron. Si ninguno lo supera, muestra `ninguno`.

Con esta entrada:

```text
5
4 7 5 6 3
```

la salida es:

```output
Promedio: 5.00
Sobre el promedio: 7 6
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static double promedio(int[] v) {
        int suma = 0;
        for (int x : v) {
            suma += x;
        }
        return (double) suma / v.length;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] puntajes = new int[n];
        for (int i = 0; i < n; i++) {
            puntajes[i] = sc.nextInt();
        }
        double prom = promedio(puntajes);
        System.out.printf("Promedio: %.2f%n", prom);
        System.out.print("Sobre el promedio:");
        boolean alguno = false;
        for (int p : puntajes) {
            if (p > prom) {
                System.out.print(" " + p);
                alguno = true;
            }
        }
        if (!alguno) {
            System.out.print(" ninguno");
        }
        System.out.println();
    }
}
```

<!-- explicacion -->
Sin el `(double)`, `suma / v.length` sería una división entera y el promedio de `4 7 5 6 3` daría 5 igual, pero el de `10 20 30 41` daría 25 en vez de 25.25. Mostrar cada puntaje con un espacio antes deja la línea bien armada, haya uno o varios.
