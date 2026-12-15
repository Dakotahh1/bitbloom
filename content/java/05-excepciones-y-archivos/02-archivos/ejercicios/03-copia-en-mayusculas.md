---
title: Copia en mayúsculas
difficulty: facil
minutes: 10
tags:
  - escribir archivos
  - PrintWriter
summary: Copia un archivo en otro, con las líneas numeradas y en mayúsculas.
hints:
  - Abre los dos archivos en el mismo try con recursos, separados por punto y coma.
  - text: Escribe cada línea con salida.println(numero + ". " + linea.toUpperCase()).
    after: 2
tests:
  - files:
      entrada.txt: |
        hola mundo
        Bitbloom en Java
        ñandú y acción
    expectedFiles:
      salida.txt: |
        1. HOLA MUNDO
        2. BITBLOOM EN JAVA
        3. ÑANDÚ Y ACCIÓN
    out: |
      Líneas copiadas: 3
  - files:
      entrada.txt: |
        x
    expectedFiles:
      salida.txt: |
        1. X
    out: |
      Líneas copiadas: 1
  - files:
      entrada.txt: |
        primera

        tercera
    expectedFiles:
      salida.txt: |
        1. PRIMERA
        2.
        3. TERCERA
    hidden: true
    out: |
      Líneas copiadas: 3
---

Copia el archivo `entrada.txt` en un archivo nuevo, `salida.txt`, con cada línea en mayúsculas y precedida por su número y un punto. Al final, muestra cuántas líneas copiaste.

Con este archivo:

```txt file=entrada.txt
hola mundo
Bitbloom en Java
ñandú y acción
```

la salida es:

```output
Líneas copiadas: 3
```

y `salida.txt` queda así:

```text
1. HOLA MUNDO
2. BITBLOOM EN JAVA
3. ÑANDÚ Y ACCIÓN
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(new File("entrada.txt"));
                PrintWriter salida = new PrintWriter("salida.txt")) {
            int numero = 0;
            while (entrada.hasNextLine()) {
                numero++;
                salida.println(numero + ". " + entrada.nextLine().toUpperCase());
            }
            System.out.println("Líneas copiadas: " + numero);
        } catch (FileNotFoundException e) {
            System.out.println("No pude abrir los archivos");
        }
    }
}
```

<!-- explicacion -->
El try con recursos cierra los dos archivos al terminar, y ese cierre es el que termina de escribir `salida.txt`. `toUpperCase()` también convierte las letras con tilde y la ñ.
