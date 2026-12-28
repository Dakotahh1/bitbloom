---
title: Escribir archivos
minutes: 20
---

Un `PrintWriter` escribe en un archivo con los mismos métodos de `System.out`: `print`, `println` y `printf`. Este programa lee `notas.txt` y escribe los aprobados en un archivo nuevo:

```txt file=notas.txt
Ana 6.5
Luis 4.0
Marta 5.8
Diego 3.1
```

```java run
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(new File("notas.txt"));
                PrintWriter salida = new PrintWriter("aprobados.txt")) {
            int aprobados = 0;
            while (entrada.hasNext()) {
                String nombre = entrada.next();
                double nota = entrada.nextDouble();
                if (nota >= 4.0) {
                    salida.printf("%s %.1f%n", nombre, nota);
                    aprobados++;
                }
            }
            System.out.println("Escribí " + aprobados + " aprobados");
        } catch (FileNotFoundException e) {
            System.out.println("No pude abrir los archivos");
        }
    }
}
```

```output
Escribí 3 aprobados
```

- `new PrintWriter("aprobados.txt")` crea el archivo. Si ya existía, **lo reemplaza**: su contenido anterior se pierde.
- Un try con recursos puede abrir varias cosas, separadas por punto y coma. Al terminar, las cierra todas.
- Debajo de la salida, Bitbloom muestra los archivos que el programa creó o cambió. Ahí puedes ver `aprobados.txt`.

```pip
idea: "new PrintWriter(nombre) parte de un archivo vacío: lo que había antes se pierde."
question: Un programa escribe 3 líneas en a.txt con new PrintWriter("a.txt"). Lo ejecutas dos veces. ¿Cuántas líneas quedan?
options:
  - "3"
  - "6"
  - Ninguna
answer: 0
explain: La segunda vez lo reemplaza por uno nuevo.
```

## Cerrar importa

Para no escribir en el disco letra por letra, el `PrintWriter` junta lo que le das en la memoria y lo manda al archivo por bloques. Al cerrarlo, manda lo que quedaba. Si nunca se cierra, el archivo puede quedar incompleto, o vacío:

```java run
import java.io.FileNotFoundException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws FileNotFoundException {
        PrintWriter salida = new PrintWriter("olvido.txt");
        salida.println("Esta línea no llega al archivo");
        System.out.println("Terminé sin cerrar");
    }
}
```

```output
Terminé sin cerrar
```

`olvido.txt` queda vacío. Con un try con recursos esto no pasa, porque el cierre ocurre solo. Si no lo usas, llama a `close()` cuando termines de escribir.

```pip
idea: Lo que escribes espera en la memoria hasta que cierras el archivo. Con un try con recursos, el cierre ocurre solo.
```

## Agregar al final

`new PrintWriter(nombre)` borra lo que había. Para agregar líneas al final de un archivo, ábrelo con `new FileWriter(nombre, true)` y pásale ese `FileWriter` al `PrintWriter`; el `true` significa "agregar":

```txt file=registro.txt
2026-12-01 Ana
2026-12-02 Luis
```

```java run
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) {
        try (PrintWriter registro = new PrintWriter(new FileWriter("registro.txt", true))) {
            registro.println("2026-12-03 Marta");
            System.out.println("Agregué una línea");
        } catch (IOException e) {
            System.out.println("No pude escribir en el registro");
        }
    }
}
```

```output
Agregué una línea
```

Ahora `registro.txt` tiene tres líneas. El constructor de `FileWriter` lanza `IOException`, por eso ese es el tipo del `catch`.

## En resumen

| Para | Usa |
| --- | --- |
| leer palabras y números | `new Scanner(new File(nombre))` |
| leer líneas | `nextLine()` del `Scanner`, o `readLine()` de un `BufferedReader` |
| crear o reemplazar un archivo | `new PrintWriter(nombre)` |
| agregar al final | `new PrintWriter(new FileWriter(nombre, true))` |

En todos los casos, ábrelo en un try con recursos.

```quiz
question: datos.txt tiene 10 líneas. Un programa hace new PrintWriter("datos.txt"), escribe una línea y lo cierra. ¿Cuántas líneas tiene datos.txt después?
options:
  - 11
  - 1
  - 10
  - 0
answer: 1
explain: new PrintWriter(nombre) reemplaza el archivo, así que las 10 líneas se pierden y queda solo la nueva. Para conservarlas había que abrirlo con new FileWriter("datos.txt", true).
```
