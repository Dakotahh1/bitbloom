---
title: Estacionamiento
difficulty: media
minutes: 10
tags:
  - if
  - división entera
summary: Calcula el cobro de un estacionamiento por bloques y con tope.
hints:
  - Los primeros 30 minutos no se cobran. Del resto, cada 15 minutos o fracción es un bloque.
  - text: 'Para dividir redondeando hacia arriba entre enteros: (minutos + 14) / 15. Después aplica el tope con Math.min.'
    after: 2
tests:
  - in: '20'
    out: |
      A pagar: $0
  - in: '46'
    out: |
      A pagar: $1000
  - in: '30'
    hidden: true
    out: |
      A pagar: $0
  - in: '31'
    hidden: true
    out: |
      A pagar: $500
  - in: '1000'
    hidden: true
    out: |
      A pagar: $8000
---

Un estacionamiento no cobra los primeros 30 minutos. Después cobra $500 por cada bloque de 15 minutos, y un bloque empezado se cobra completo. Nunca cobra más de $8.000. Lee los minutos, un entero, y muestra cuánto se paga.

Con la entrada `46`, la salida es:

```output
A pagar: $1000
```

Con `20`:

```output
A pagar: $0
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int minutos = Integer.parseInt(lector.readLine());
        int cobro = 0;
        if (minutos > 30) {
            int bloques = (minutos - 30 + 14) / 15;
            cobro = Math.min(bloques * 500, 8000);
        }
        System.out.println("A pagar: $" + cobro);
    }
}
```

<!-- explicacion -->
46 minutos son 16 después de los 30 gratis: un bloque completo y uno empezado, $1000. Sumar 14 antes de dividir por 15 redondea hacia arriba sin usar decimales: 16 + 14 = 30, y 30 / 15 da 2. Con 15 minutos exactos, 15 + 14 = 29 y 29 / 15 da 1.
