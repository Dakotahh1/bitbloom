---
title: Mediciones con errores
difficulty: media
minutes: 18
tags:
  - leer archivos
  - excepciones
summary: Separa las líneas buenas de las malas y promedia por sensor.
hints:
  - Corta cada línea con trim() y split("\\s+"). Una línea sirve si tiene exactamente dos partes y la segunda es un número.
  - text: Convierte la segunda parte con Double.parseDouble dentro de un try, y en el catch de NumberFormatException informa la línea.
    after: 2
  - text: Para los promedios, dos TreeMap por sensor, uno con la suma y otro con la cantidad.
    after: 3
tests:
  - files:
      mediciones.txt: |
        S1 20.5
        S2 18.0
        S1 21.1
        S2 abc
        S3
        S1 19.9
        S2 18.6
        S3 25.0 extra
    expectedFiles:
      limpio.txt: |
        S1 20.5
        S2 18.0
        S1 21.1
        S1 19.9
        S2 18.6
    out: |
      Línea 4 ignorada: S2 abc
      Línea 5 ignorada: S3
      Línea 8 ignorada: S3 25.0 extra
      S1: 20.50
      S2: 18.30
  - files:
      mediciones.txt: |
        A 1.5
        A 2
    expectedFiles:
      limpio.txt: |
        A 1.5
        A 2.0
    out: |
      A: 1.75
  - files:
      mediciones.txt: |
        B 3,5
        B 4.0
        C 10.0
        C 11.0
        C 12.5
        B 6.1
    expectedFiles:
      limpio.txt: |
        B 4.0
        C 10.0
        C 11.0
        C 12.5
        B 6.1
    hidden: true
    out: |
      Línea 1 ignorada: B 3,5
      B: 5.05
      C: 11.17
---

El archivo `mediciones.txt` tiene una medición por línea: el nombre de un sensor y un valor. Algunas líneas vienen dañadas. Una línea sirve si tiene exactamente dos partes y la segunda es un número.

Por cada línea dañada, muestra `Línea`, su número, `ignorada:` y su contenido. Escribe las líneas buenas en `limpio.txt`, con el valor con un decimal. Al final, muestra el promedio de cada sensor con dos decimales, en orden alfabético.

Con este archivo:

```txt file=mediciones.txt
S1 20.5
S2 18.0
S1 21.1
S2 abc
S3
S1 19.9
S2 18.6
S3 25.0 extra
```

la salida es:

```output
Línea 4 ignorada: S2 abc
Línea 5 ignorada: S3
Línea 8 ignorada: S3 25.0 extra
S1: 20.50
S2: 18.30
```

y `limpio.txt` queda así:

```text
S1 20.5
S2 18.0
S1 21.1
S1 19.9
S2 18.6
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        TreeMap<String, Double> suma = new TreeMap<>();
        TreeMap<String, Integer> cantidad = new TreeMap<>();
        try (Scanner archivo = new Scanner(new File("mediciones.txt"));
                PrintWriter limpio = new PrintWriter("limpio.txt")) {
            int numero = 0;
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                numero++;
                String[] partes = linea.trim().split("\\s+");
                double valor;
                try {
                    if (partes.length != 2) {
                        throw new NumberFormatException();
                    }
                    valor = Double.parseDouble(partes[1]);
                } catch (NumberFormatException e) {
                    System.out.println("Línea " + numero + " ignorada: " + linea);
                    continue;
                }
                limpio.printf("%s %.1f%n", partes[0], valor);
                suma.put(partes[0], suma.getOrDefault(partes[0], 0.0) + valor);
                cantidad.put(partes[0], cantidad.getOrDefault(partes[0], 0) + 1);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe mediciones.txt");
            return;
        }
        for (String sensor : suma.keySet()) {
            System.out.printf("%s: %.2f%n", sensor, suma.get(sensor) / cantidad.get(sensor));
        }
    }
}
```

<!-- explicacion -->
Las dos formas de que una línea falle terminan en el mismo `catch`: la solución lanza ella misma un `NumberFormatException` cuando la línea no tiene dos partes, para no repetir el mensaje. También estaría bien revisar la cantidad de partes con un `if` aparte. El `continue` salta al siguiente ciclo, así que una línea dañada no llega al archivo limpio ni a los promedios.
