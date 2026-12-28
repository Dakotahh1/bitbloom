---
title: Boletín de notas
difficulty: dificil
minutes: 22
tags:
  - CSV
  - objetos
  - Comparator
summary: Calcula promedios desde un CSV y escribe dos archivos ordenados.
hints:
  - Una clase Alumno con nombre y promedio, y una lista para cada grupo, o una sola lista ordenada que se reparte al escribir.
  - text: Ordena con Comparator.comparing(Alumno::getPromedio).reversed().thenComparing(Alumno::getNombre).
    after: 2
  - text: La aprobación usa el promedio sin redondear, y el archivo lo muestra con printf y %.1f.
    after: 3
tests:
  - files:
      alumnos.csv: |
        nombre,n1,n2,n3
        Ana,5.5,6.0,6.5
        Luis,3.0,4.0,3.5
        Marta,4.0,4.0,4.1
        Diego,6.8,7.0,6.9
        Sofia,3.9,4.1,4.2
        Tomas,2.0,3.5,4.0
    expectedFiles:
      aprobados.txt: |
        Diego 6.9
        Ana 6.0
        Sofia 4.1
        Marta 4.0
      reprobados.txt: |
        Luis 3.5
        Tomas 3.2
    out: |
      Aprobados: 4
      Reprobados: 2
      Mejor promedio: Diego (6.9)
  - files:
      alumnos.csv: |
        nombre,n1,n2,n3
        Pip,7.0,7.0,7.0
    expectedFiles:
      aprobados.txt: |
        Pip 7.0
      reprobados.txt: "\n"
    out: |
      Aprobados: 1
      Reprobados: 0
      Mejor promedio: Pip (7.0)
  - files:
      alumnos.csv: |
        nombre,n1,n2,n3
        Zoe,5.0,5.0,5.0
        Bruno,3.9,3.9,3.9
        Ana,5.0,5.0,5.0
        Ivan,3.5,3.9,4.0
    expectedFiles:
      aprobados.txt: |
        Ana 5.0
        Zoe 5.0
      reprobados.txt: |
        Bruno 3.9
        Ivan 3.8
    hidden: true
    out: |
      Aprobados: 2
      Reprobados: 2
      Mejor promedio: Ana (5.0)
---

El archivo `alumnos.csv` tiene un encabezado y una línea por estudiante, con su nombre y tres notas. Un estudiante aprueba si el promedio de sus tres notas es de 4.0 o más. Escribe dos archivos, `aprobados.txt` y `reprobados.txt`, con el nombre y el promedio con un decimal, del mejor promedio al peor; si dos promedios son iguales, por nombre. Los dos archivos se crean siempre, aunque queden vacíos. Al final, muestra cuántos aprobaron, cuántos reprobaron y quién tuvo el mejor promedio.

Con este archivo:

```csv file=alumnos.csv
nombre,n1,n2,n3
Ana,5.5,6.0,6.5
Luis,3.0,4.0,3.5
Marta,4.0,4.0,4.1
Diego,6.8,7.0,6.9
Sofia,3.9,4.1,4.2
Tomas,2.0,3.5,4.0
```

la salida es:

```output
Aprobados: 4
Reprobados: 2
Mejor promedio: Diego (6.9)
```

`aprobados.txt` queda así:

```text
Diego 6.9
Ana 6.0
Sofia 4.1
Marta 4.0
```

y `reprobados.txt` así:

```text
Luis 3.5
Tomas 3.2
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

class Alumno {
    private String nombre;
    private double promedio;

    public Alumno(String nombre, double promedio) {
        this.nombre = nombre;
        this.promedio = promedio;
    }

    public String getNombre() {
        return nombre;
    }

    public double getPromedio() {
        return promedio;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Alumno> alumnos = new ArrayList<>();
        try (Scanner archivo = new Scanner(new File("alumnos.csv"))) {
            archivo.nextLine();
            while (archivo.hasNextLine()) {
                String[] c = archivo.nextLine().split(",");
                double suma = Double.parseDouble(c[1]) + Double.parseDouble(c[2]) + Double.parseDouble(c[3]);
                alumnos.add(new Alumno(c[0], suma / 3));
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe alumnos.csv");
            return;
        }
        alumnos.sort(Comparator.comparing(Alumno::getPromedio).reversed().thenComparing(Alumno::getNombre));
        int aprobados = 0;
        try (PrintWriter ap = new PrintWriter("aprobados.txt");
                PrintWriter rep = new PrintWriter("reprobados.txt")) {
            for (Alumno a : alumnos) {
                if (a.getPromedio() >= 4.0) {
                    ap.printf("%s %.1f%n", a.getNombre(), a.getPromedio());
                    aprobados++;
                } else {
                    rep.printf("%s %.1f%n", a.getNombre(), a.getPromedio());
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir los archivos");
            return;
        }
        System.out.println("Aprobados: " + aprobados);
        System.out.println("Reprobados: " + (alumnos.size() - aprobados));
        Alumno mejor = alumnos.get(0);
        System.out.printf("Mejor promedio: %s (%.1f)%n", mejor.getNombre(), mejor.getPromedio());
    }
}
```

<!-- explicacion -->
Ordenar una sola vez y repartir al escribir deja los dos archivos ordenados sin trabajo extra, porque cada grupo conserva el orden de la lista. El mejor promedio es el primero de la lista ordenada. La aprobación se decide con el promedio exacto, y el archivo solo lo muestra redondeado.

<!-- pasos -->
1. Lee el archivo saltando el encabezado, y crea un alumno con su nombre y su promedio.
2. Ordena la lista por promedio, de mayor a menor y, si empatan, por nombre.
3. Abre los dos archivos en el mismo try.
4. Recorre la lista ya ordenada y escribe a cada uno donde corresponde.
5. El mejor promedio es el primero de la lista.

<!-- ojo -->
Los dos archivos se crean siempre, aunque nadie haya reprobado.

<!-- pregunta -->
```quiz
question: Eva tiene 3.9, 4.0 y 4.0. ¿Dónde queda?
options:
  - En aprobados, con 4.0
  - En reprobados, con 4.0
  - En reprobados, con 3.9
answer: 1
explain: Su promedio es 3.97. Con un decimal se ve 4.0, pero no alcanza.
```
