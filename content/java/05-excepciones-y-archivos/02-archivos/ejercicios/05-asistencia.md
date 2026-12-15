---
title: Registro de asistencia
difficulty: media
minutes: 15
tags:
  - agregar a un archivo
  - TreeMap
summary: Agrega la asistencia del día a un archivo y cuenta las asistencias de cada persona.
hints:
  - Primero agrega los nombres con un PrintWriter sobre new FileWriter("asistencia.txt", true). Ciérralo antes de volver a leer el archivo.
  - text: Después lee el archivo completo y cuenta cada nombre en un TreeMap<String, Integer>.
    after: 2
  - text: Si el archivo no existía, el FileWriter en modo agregar lo crea.
    after: 3
tests:
  - in: Luis Ana Pedro
    files:
      asistencia.txt: |
        Ana
        Luis
        Ana
        Marta
    expectedFiles:
      asistencia.txt: |
        Ana
        Luis
        Ana
        Marta
        Luis
        Ana
        Pedro
    out: |
      Agregados: 3
      Ana: 3
      Luis: 2
      Marta: 1
      Pedro: 1
  - files:
      asistencia.txt: |
        Ana
        Ana
    out: |
      Agregados: 0
      Ana: 2
  - in: |-
      Rosa
      Ivan
    expectedFiles:
      asistencia.txt: |
        Rosa
        Ivan
    hidden: true
    out: |
      Agregados: 2
      Ivan: 1
      Rosa: 1
---

El archivo `asistencia.txt` guarda un nombre por línea, uno por cada vez que alguien asistió a clases. Lee los nombres de los asistentes de hoy desde la entrada, hasta que se acabe, y agrégalos al final del archivo, uno por línea. Después, muestra cuántos agregaste y cuántas asistencias tiene cada persona en total, en orden alfabético. Si el archivo no existe, se crea.

Con este archivo:

```txt file=asistencia.txt
Ana
Luis
Ana
Marta
```

y la entrada `Luis Ana Pedro`, la salida es:

```output
Agregados: 3
Ana: 3
Luis: 2
Marta: 1
Pedro: 1
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int agregados = 0;
        try (PrintWriter salida = new PrintWriter(new FileWriter("asistencia.txt", true))) {
            while (sc.hasNext()) {
                salida.println(sc.next());
                agregados++;
            }
        } catch (IOException e) {
            System.out.println("No pude escribir en asistencia.txt");
            return;
        }
        System.out.println("Agregados: " + agregados);
        TreeMap<String, Integer> conteo = new TreeMap<>();
        try (Scanner archivo = new Scanner(new File("asistencia.txt"))) {
            while (archivo.hasNext()) {
                String nombre = archivo.next();
                conteo.put(nombre, conteo.getOrDefault(nombre, 0) + 1);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude leer asistencia.txt");
            return;
        }
        for (String nombre : conteo.keySet()) {
            System.out.println(nombre + ": " + conteo.get(nombre));
        }
    }
}
```

<!-- explicacion -->
El orden importa: el archivo se abre para agregar, se cierra al terminar el primer `try`, y recién entonces se abre para leer. Así la lectura ya ve las líneas nuevas. Abrir con `new PrintWriter("asistencia.txt")` habría borrado todo el historial.
