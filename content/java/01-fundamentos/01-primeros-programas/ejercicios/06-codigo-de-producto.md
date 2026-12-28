---
title: Código de producto
difficulty: media
minutes: 8
tags:
  - String.format
  - substring
summary: Arma el código de un producto con letras en mayúsculas y números con ceros a la izquierda.
hints:
  - El año se reduce a sus dos últimas cifras con anio % 100.
  - text: '%02d escribe un entero con al menos 2 cifras y %04d con al menos 4, con ceros a la izquierda.'
    after: 2
  - text: String.format("%s-%02d-%04d", letras, anio % 100, correlativo) arma el código completo.
    after: 3
tests:
  - in: |-
      manzana
      2007
      42
    out: |
      Código: MAN-07-0042
  - in: |-
      Leche
      2026
      1530
    out: |
      Código: LEC-26-1530
  - in: |-
      pan
      2000
      7
    hidden: true
    out: |
      Código: PAN-00-0007
  - in: |-
      YOGUR
      1999
      9999
    hidden: true
    out: |
      Código: YOG-99-9999
---

Una bodega identifica cada producto con un código de tres partes separadas por guiones:

- las tres primeras letras del nombre, en mayúsculas;
- las dos últimas cifras del año en que llegó, con un cero adelante si hace falta;
- un número correlativo de cuatro cifras, con ceros a la izquierda.

Lee, uno por línea, el nombre, que es una palabra de al menos tres letras escrita como sea, el año y el correlativo, y muestra el código.

Con esta entrada:

```text
manzana
2007
42
```

la salida es:

```output
Código: MAN-07-0042
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String nombre = lector.readLine();
        int anio = Integer.parseInt(lector.readLine());
        int correlativo = Integer.parseInt(lector.readLine());
        String letras = nombre.substring(0, 3).toUpperCase();
        String codigo = String.format("%s-%02d-%04d", letras, anio % 100, correlativo);
        System.out.println("Código: " + codigo);
    }
}
```

<!-- explicacion -->
`String.format` usa los mismos formatos que `printf`, pero en vez de mostrar el texto lo entrega, así que puedes guardarlo en una variable y usarlo después. Con `%02d`, el año 2000 queda como `00` y no como `0`. Fíjate en el orden: primero se cortan las tres letras y después se pasan a mayúsculas; al revés también funciona, porque `toUpperCase` no cambia el largo del texto.

<!-- pasos -->
1. Lee el nombre, el año y el correlativo.
2. Toma las tres primeras letras del nombre y pásalas a mayúsculas.
3. Las dos últimas cifras del año son el resto de dividirlo por 100.
4. Arma el código con un formato que complete con ceros: dos cifras para el año y cuatro para el correlativo.

<!-- ojo -->
El 2007 se muestra como 07, y el correlativo ocupa siempre cuatro cifras.
