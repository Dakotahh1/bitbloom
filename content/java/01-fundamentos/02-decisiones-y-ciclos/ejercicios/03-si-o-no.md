---
title: ¿Sí o no?
difficulty: facil
minutes: 7
tags:
  - do-while
  - equalsIgnoreCase
summary: Pide una respuesta hasta que sea sí o no, escrita como sea.
hints:
  - Es el caso típico de do-while. Hay que leer al menos una respuesta antes de saber si sirve.
  - text: equalsIgnoreCase compara sin fijarse en mayúsculas, así que "SI", "Si" y "si" valen lo mismo.
    after: 2
  - text: Declara la respuesta antes del do, porque la condición del while está fuera de sus llaves.
    after: 3
tests:
  - in: |-
      quizas
      SI
    out: |
      Responde si o no
      Recibirás avisos
  - in: 'No'
    out: |
      No recibirás avisos
  - in: |-
      bueno
      ya
      talvez
      nO
    hidden: true
    out: |
      Responde si o no
      Responde si o no
      Responde si o no
      No recibirás avisos
  - in: Si
    hidden: true
    out: |
      Recibirás avisos
---

Un formulario pregunta si quieres recibir avisos y solo acepta `si` o `no`, escritos con mayúsculas o minúsculas. Lee respuestas, una por línea, hasta que llegue una válida. Por cada respuesta que no sirva, muestra `Responde si o no`. Al final, muestra `Recibirás avisos` o `No recibirás avisos`.

Con esta entrada:

```text
quizas
SI
```

la salida es:

```output
Responde si o no
Recibirás avisos
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String respuesta;
        boolean valida;
        do {
            respuesta = lector.readLine();
            valida = respuesta.equalsIgnoreCase("si") || respuesta.equalsIgnoreCase("no");
            if (!valida) {
                System.out.println("Responde si o no");
            }
        } while (!valida);
        if (respuesta.equalsIgnoreCase("si")) {
            System.out.println("Recibirás avisos");
        } else {
            System.out.println("No recibirás avisos");
        }
    }
}
```

<!-- explicacion -->
El `boolean valida` guarda el resultado de la comparación para no repetirla en el `if` y en el `while`. En Java una condición siempre es un `boolean`: no hay números que hagan de verdadero o falso, como en C. `respuesta` se declara antes del `do` porque una variable declarada dentro de las llaves deja de existir al cerrarlas, y la condición del `while` y el `if` final la necesitan.

<!-- pasos -->
1. Lee una respuesta dentro de un ciclo que dé al menos una vuelta.
2. Revisa si es una de las dos aceptadas, sin importar las mayúsculas.
3. Si no lo es, muestra el aviso y vuelve a leer.
4. Al salir del ciclo, muestra el mensaje que corresponde a la respuesta.

<!-- ojo -->
La respuesta se usa también después del ciclo, así que se declara antes.
