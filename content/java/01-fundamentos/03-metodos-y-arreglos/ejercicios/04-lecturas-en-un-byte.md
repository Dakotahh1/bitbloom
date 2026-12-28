---
title: Lecturas en un byte
difficulty: facil
minutes: 8
tags:
  - casting
  - byte
  - readLine hasta null
summary: Convierte lecturas a byte y descubre cuáles no caben.
hints:
  - (byte) lectura hace la conversión. Guarda el resultado en una variable de tipo byte.
  - text: Una lectura se guardó bien si el byte vale lo mismo que el int original. Puedes compararlos con ==, porque los dos son enteros.
    after: 2
tests:
  - in: |-
      25
      127
      200
      -130
    out: |
      25 -> 25
      127 -> 127
      200 -> -56 (se perdió)
      -130 -> 126 (se perdió)
      Bien guardadas: 2 de 4
  - in: |-
      -128
      128
    out: |
      -128 -> -128
      128 -> -128 (se perdió)
      Bien guardadas: 1 de 2
  - in: |-
      256
      0
      1000
      -1
    hidden: true
    out: |
      256 -> 0 (se perdió)
      0 -> 0
      1000 -> -24 (se perdió)
      -1 -> -1
      Bien guardadas: 2 de 4
  - in: ''
    hidden: true
    out: |
      Bien guardadas: 0 de 0
---

Un sensor de temperatura guarda cada lectura en un `byte` para ahorrar memoria, pero a veces la lectura no cabe. Lee números enteros, uno por línea, hasta que se acabe la entrada. Por cada uno muestra la lectura, una flecha `->` y el valor que queda en el `byte`. Si no es el mismo, agrega `(se perdió)`.

Al final, muestra cuántas lecturas se guardaron bien y cuántas fueron en total.

Con esta entrada:

```text
25
127
200
-130
```

la salida es:

```output
25 -> 25
127 -> 127
200 -> -56 (se perdió)
-130 -> 126 (se perdió)
Bien guardadas: 2 de 4
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int total = 0;
        int bien = 0;
        String linea = lector.readLine();
        while (linea != null) {
            int lectura = Integer.parseInt(linea);
            byte guardada = (byte) lectura;
            if (guardada == lectura) {
                System.out.println(lectura + " -> " + guardada);
                bien++;
            } else {
                System.out.println(lectura + " -> " + guardada + " (se perdió)");
            }
            total++;
            linea = lector.readLine();
        }
        System.out.println("Bien guardadas: " + bien + " de " + total);
    }
}
```

<!-- explicacion -->
En `guardada == lectura`, Java promueve el `byte` a `int` y compara dos enteros, así que el resultado es exacto. Un `byte` cuenta de -128 a 127 y después da la vuelta: 200 se pasa por 73 del máximo, y el conteo desde -128 termina en -56. Hay que escribir el casting porque de `int` a `byte` se puede perder información; sin él, `javac` se queja con `possible lossy conversion from int to byte`.

<!-- pasos -->
1. Lee líneas hasta que no quede ninguna.
2. Convierte cada una en un entero y guárdala en el tipo chico, pidiendo la conversión.
3. Compara lo que quedó guardado con la lectura original.
4. Muestra las dos. Si cambió, agrega el aviso. Si no, cuéntala como buena.
5. Lleva aparte la cuenta de todas las lecturas.

<!-- ojo -->
Un byte guarda desde -128 hasta 127. Al pasarse da la vuelta y sigue desde el otro extremo.
