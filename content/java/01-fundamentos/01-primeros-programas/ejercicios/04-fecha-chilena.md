---
title: Fecha a la chilena
difficulty: facil
minutes: 6
tags:
  - substring
  - String
summary: Cambia una fecha del formato año-mes-día al formato día/mes/año.
hints:
  - En 2026-12-15 el año ocupa las posiciones 0 a 3, el mes la 5 y la 6, y el día la 8 y la 9.
  - text: 'substring(i, j) entrega desde i hasta antes de j: el día es fecha.substring(8, 10).'
    after: 2
tests:
  - in: '2026-12-15'
    out: |
      Fecha: 15/12/2026
      Corta: 15/12/26
  - in: '1999-01-05'
    out: |
      Fecha: 05/01/1999
      Corta: 05/01/99
  - in: '2000-02-29'
    hidden: true
    out: |
      Fecha: 29/02/2000
      Corta: 29/02/00
  - in: '2010-10-10'
    hidden: true
    out: |
      Fecha: 10/10/2010
      Corta: 10/10/10
---

Los sistemas suelen guardar las fechas como `año-mes-día`, por ejemplo `2026-12-15`, porque así quedan bien ordenadas. En Chile se escriben al revés. Lee una fecha en el primer formato y muéstrala como `día/mes/año`, y también en la forma corta, con solo las dos últimas cifras del año.

Con la entrada `2026-12-15`, la salida es:

```output
Fecha: 15/12/2026
Corta: 15/12/26
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String fecha = lector.readLine();
        String anio = fecha.substring(0, 4);
        String mes = fecha.substring(5, 7);
        String dia = fecha.substring(8, 10);
        System.out.println("Fecha: " + dia + "/" + mes + "/" + anio);
        System.out.println("Corta: " + dia + "/" + mes + "/" + anio.substring(2, 4));
    }
}
```

<!-- explicacion -->
Como la fecha llega siempre con el mismo largo, cada parte está en posiciones fijas y `substring` las corta sin convertir nada a número. Por eso se conservan los ceros de `05` y de `01`: si las hubieras leído como `int`, habrías tenido que volver a agregarlos con `%02d`. Recuerda que `substring` no cambia `fecha`; entrega un texto nuevo cada vez.

<!-- pasos -->
1. Lee la fecha como un texto.
2. Saca los tres pedazos por su posición: el año, el mes y el día.
3. Muéstralos en el otro orden, con una barra entre ellos.
4. Para la forma corta, saca del año sus dos últimas cifras.

<!-- ojo -->
Las posiciones se cuentan desde 0, y los guiones también ocupan una.
