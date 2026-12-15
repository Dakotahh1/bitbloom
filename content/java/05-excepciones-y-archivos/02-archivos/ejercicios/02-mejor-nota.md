---
title: La mejor nota
difficulty: facil
minutes: 10
tags:
  - leer archivos
summary: Lee las notas de un curso desde un archivo.
hints:
  - Cada línea tiene un nombre y una nota, así que next() y nextDouble() del Scanner del archivo sirven.
  - text: Guarda el nombre y la nota de la mejor hasta el momento, y cámbialos solo cuando aparezca una mayor.
    after: 2
tests:
  - files:
      notas.txt: |
        Ana 6.5
        Luis 4.0
        Marta 5.8
        Diego 3.1
        Sofia 6.9
    out: |
      Mejor nota: Sofia (6.9)
      Promedio: 5.26
      Reprobados: 1
  - files:
      notas.txt: |
        Luis 3.9
        Ana 6.0
        Bea 6.0
    out: |
      Mejor nota: Ana (6.0)
      Promedio: 5.30
      Reprobados: 1
  - hidden: true
    out: |
      No se encontró notas.txt
---

El archivo `notas.txt` tiene una línea por estudiante, con su nombre y su nota. Muestra quién tuvo la mejor nota, el promedio del curso con dos decimales y cuántos reprobaron, con nota menor que 4.0. Si dos tienen la mejor nota, muestra al primero. Si el archivo no existe, muestra `No se encontró notas.txt`.

Con este archivo:

```txt file=notas.txt
Ana 6.5
Luis 4.0
Marta 5.8
Diego 3.1
Sofia 6.9
```

la salida es:

```output
Mejor nota: Sofia (6.9)
Promedio: 5.26
Reprobados: 1
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner archivo = new Scanner(new File("notas.txt"))) {
            String mejor = "";
            double mejorNota = -1;
            double suma = 0;
            int cantidad = 0;
            int reprobados = 0;
            while (archivo.hasNext()) {
                String nombre = archivo.next();
                double nota = archivo.nextDouble();
                if (nota > mejorNota) {
                    mejorNota = nota;
                    mejor = nombre;
                }
                if (nota < 4.0) {
                    reprobados++;
                }
                suma += nota;
                cantidad++;
            }
            System.out.println("Mejor nota: " + mejor + " (" + mejorNota + ")");
            System.out.printf("Promedio: %.2f%n", suma / cantidad);
            System.out.println("Reprobados: " + reprobados);
        } catch (FileNotFoundException e) {
            System.out.println("No se encontró notas.txt");
        }
    }
}
```

<!-- explicacion -->
Todo el trabajo ocurre en un solo recorrido del archivo: la mejor nota, la suma y los reprobados se van actualizando línea a línea. Empezar `mejorNota` en -1 asegura que la primera nota del archivo siempre la reemplace.
