---
title: Contar líneas y palabras
difficulty: facil
minutes: 10
tags:
  - leer archivos
  - Scanner
summary: Cuenta las líneas y palabras de un archivo y encuentra la línea más larga.
hints:
  - Abre el archivo con new Scanner(new File("texto.txt")) en un try con recursos, y recórrelo con hasNextLine y nextLine.
  - text: 'Para contar las palabras de una línea, usa trim() y split("\\s+"), pero solo si la línea no queda vacía: split de un texto vacío entrega un arreglo con un elemento.'
    after: 2
  - text: Si el archivo no existe, el catch de FileNotFoundException muestra el mensaje.
    after: 3
tests:
  - files:
      texto.txt: |
        El puerto despierta temprano
        las grúas giran sobre el agua
        y los cerros miran el mar
        mientras sube el primer ascensor
    out: |
      Líneas: 4
      Palabras: 21
      Más larga: mientras sube el primer ascensor
  - files:
      texto.txt: |
        uno  dos

        tres
    out: |
      Líneas: 3
      Palabras: 3
      Más larga: uno  dos
  - hidden: true
    out: |
      No existe texto.txt
---

Lee el archivo `texto.txt` y muestra cuántas líneas y cuántas palabras tiene, y su línea más larga; si hay empate, la primera. Las líneas vacías cuentan como líneas, pero no tienen palabras. Si el archivo no existe, muestra `No existe texto.txt`.

Con este archivo:

```txt file=texto.txt
El puerto despierta temprano
las grúas giran sobre el agua
y los cerros miran el mar
mientras sube el primer ascensor
```

la salida es:

```output
Líneas: 4
Palabras: 21
Más larga: mientras sube el primer ascensor
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner archivo = new Scanner(new File("texto.txt"))) {
            int lineas = 0;
            int palabras = 0;
            String masLarga = "";
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                lineas++;
                String limpia = linea.trim();
                if (limpia.length() > 0) {
                    palabras += limpia.split("\\s+").length;
                }
                if (linea.length() > masLarga.length()) {
                    masLarga = linea;
                }
            }
            System.out.println("Líneas: " + lineas);
            System.out.println("Palabras: " + palabras);
            System.out.println("Más larga: " + masLarga);
        } catch (FileNotFoundException e) {
            System.out.println("No existe texto.txt");
        }
    }
}
```

<!-- explicacion -->
Leer un archivo línea por línea es igual que leer el teclado, con la diferencia de que el `Scanner` se crea con un `File`. Como la comparación es `>` y no `>=`, una línea igual de larga que la mayor no la reemplaza, y gana la primera.
