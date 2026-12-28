---
title: Clave de acceso
difficulty: media
minutes: 10
tags:
  - equals
  - for
  - break
summary: Da tres intentos para escribir una clave.
hints:
  - Lee cada intento con readLine y compáralo con equals, nunca con ==.
  - text: Un for de 1 a 3 con break cuando la clave es correcta. Para saber después si se acertó, guarda el resultado en un boolean.
    after: 2
tests:
  - in: |-
      1234
      pip2026
    out: |
      Acceso permitido en el intento 2
  - in: |-
      abc
      def
      ghi
    out: |
      Cuenta bloqueada
  - in: pip2026
    hidden: true
    out: |
      Acceso permitido en el intento 1
  - in: |-
      PIP2026
      pip 2026
      pip2026
    hidden: true
    out: |
      Acceso permitido en el intento 3
---

Un sistema da tres intentos para escribir la clave, que es `pip2026`. Lee los intentos, uno por línea. Si uno es correcto, muestra en qué intento se acertó y no leas más. Si los tres fallan, muestra `Cuenta bloqueada`.

Con esta entrada:

```text
1234
pip2026
```

la salida es:

```output
Acceso permitido en el intento 2
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        boolean acerto = false;
        for (int intento = 1; intento <= 3; intento++) {
            String clave = lector.readLine();
            if (clave.equals("pip2026")) {
                System.out.println("Acceso permitido en el intento " + intento);
                acerto = true;
                break;
            }
        }
        if (!acerto) {
            System.out.println("Cuenta bloqueada");
        }
    }
}
```

<!-- explicacion -->
`equals` distingue mayúsculas, así que `PIP2026` no sirve, y tampoco `pip 2026`, que tiene un espacio. El `break` detiene el ciclo apenas se acierta: si la entrada tuviera más líneas, no se leerían. El `boolean` recuerda qué pasó dentro del ciclo para decidir después.

<!-- pasos -->
1. Repite hasta tres veces: lee un intento y compáralo con la clave.
2. Si coincide, muestra el número del intento, anota que acertó y sal del ciclo.
3. Al terminar, si nunca acertó, muestra que la cuenta quedó bloqueada.

<!-- ojo -->
Cuando aciertan no se lee ningún intento más.
