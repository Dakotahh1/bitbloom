---
title: Promedio sin la peor nota
difficulty: facil
minutes: 10
tags:
  - Arrays.sort
  - Arrays.toString
summary: Ordena las notas con Arrays.sort, descarta la peor y promedia el resto.
hints:
  - Después de Arrays.sort(notas), la peor nota queda en notas[0].
  - text: El método suma desde la posición 1 hasta el final y divide por notas.length - 1.
    after: 2
  - text: Arrays.toString(notas) arma el texto con los corchetes y las comas.
    after: 3
tests:
  - in: |-
      5
      4.5 6.0 3.2 5.8 6.5
    out: |
      [3.2, 4.5, 5.8, 6.0, 6.5]
      Se elimina: 3.2
      Promedio: 5.7
  - in: |-
      2
      7.0 1.0
    out: |
      [1.0, 7.0]
      Se elimina: 1.0
      Promedio: 7.0
  - in: |-
      4
      5.0 5.0 5.0 5.0
    hidden: true
    out: |
      [5.0, 5.0, 5.0, 5.0]
      Se elimina: 5.0
      Promedio: 5.0
  - in: |-
      3
      6.2 2.0 4.4
    hidden: true
    out: |
      [2.0, 4.4, 6.2]
      Se elimina: 2.0
      Promedio: 5.3
---

En muchos ramos se elimina la peor nota antes de promediar. Lee la cantidad de notas, que son al menos dos, y después las notas. Ordénalas de menor a mayor con `Arrays.sort` y muéstralas con `Arrays.toString`. Después muestra la nota que se elimina y el promedio de las demás, con un decimal.

Calcula el promedio en un método `promedioSinLaPeor(double[] notas)`, que recibe las notas ya ordenadas.

Con esta entrada:

```text
5
4.5 6.0 3.2 5.8 6.5
```

la salida es:

```output
[3.2, 4.5, 5.8, 6.0, 6.5]
Se elimina: 3.2
Promedio: 5.7
```

<!-- solucion -->
```java
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static double promedioSinLaPeor(double[] notas) {
        double suma = 0;
        for (int i = 1; i < notas.length; i++) {
            suma += notas[i];
        }
        return suma / (notas.length - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        double[] notas = new double[n];
        for (int i = 0; i < n; i++) {
            notas[i] = sc.nextDouble();
        }
        Arrays.sort(notas);
        System.out.println(Arrays.toString(notas));
        System.out.println("Se elimina: " + notas[0]);
        System.out.printf("Promedio: %.1f%n", promedioSinLaPeor(notas));
    }
}
```

<!-- explicacion -->
`Arrays.sort` ordena el mismo arreglo, no una copia, así que después de llamarlo las notas quedan ordenadas para todo el resto del programa. Por eso el método puede saltarse la posición 0 sin buscar la menor. En C habrías escrito tu propio ordenamiento; en Java viene hecho en la clase `Arrays`, igual que `Arrays.toString`, que evita el ciclo para mostrar el arreglo.

<!-- pasos -->
1. Lee las notas en un arreglo de decimales.
2. Ordénalo y muéstralo completo.
3. La peor quedó en la primera posición: muéstrala.
4. En el método, suma desde la segunda nota hasta la última.
5. Divide por la cantidad de notas que sumaste.

<!-- ojo -->
Se divide por una nota menos, porque la peor no cuenta.
