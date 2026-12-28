---
title: Leer archivos
minutes: 20
---

Lo que un programa guarda en variables desaparece cuando termina. Para que los datos duren, se guardan en **archivos**. En los ejemplos y ejercicios de Bitbloom, los archivos están en la misma carpeta que el programa, así que basta con su nombre. Este es `notas.txt`:

```txt file=notas.txt
Ana 6.5
Luis 4.0
Marta 5.8
Diego 3.1
```

## Con Scanner

Un `Scanner` lee un archivo igual que lee el teclado: se le pasa un `File` en vez de `System.in`, y todos sus métodos funcionan como ya conoces.

```java run
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner archivo = new Scanner(new File("notas.txt"))) {
            double suma = 0;
            int cantidad = 0;
            while (archivo.hasNext()) {
                String nombre = archivo.next();
                double nota = archivo.nextDouble();
                System.out.println(nombre + ": " + nota);
                suma += nota;
                cantidad++;
            }
            System.out.printf("Promedio: %.2f%n", suma / cantidad);
        } catch (FileNotFoundException e) {
            System.out.println("No encontré notas.txt");
        }
    }
}
```

```output
Ana: 6.5
Luis: 4.0
Marta: 5.8
Diego: 3.1
Promedio: 4.85
```

- `new File("notas.txt")` representa el archivo, y `new Scanner(...)` lo abre para leerlo.
- Si el archivo no existe, el constructor lanza un `FileNotFoundException`. Es una excepción obligatoria, así que hay que atraparla o declararla con `throws`.
- `try (...)` es un **try con recursos**: lo que se abre entre los paréntesis se cierra solo al terminar el bloque, haya fallado algo o no. Es la forma recomendada de trabajar con archivos.

```pip
idea: "Abre el archivo entre los paréntesis del try: así se cierra solo, haya fallado algo o no."
question: ¿Qué pasa si notas.txt no existe?
options:
  - El ciclo no da ninguna vuelta
  - Se lanza una excepción al abrirlo
  - Se crea un archivo vacío
answer: 1
explain: El constructor lanza FileNotFoundException antes de leer nada.
```

## Línea por línea

Un archivo CSV guarda una tabla: una fila por línea, los valores separados por comas y, casi siempre, una primera línea con los nombres de las columnas.

```csv file=ventas.csv
producto,cantidad,precio
pan,12,1200
leche,5,990
queso,2,4590
```

Se lee con `nextLine`, y cada línea se corta con `split(",")`:

```java run
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File("ventas.csv"))) {
            archivo.nextLine(); // salta el encabezado
            int total = 0;
            while (archivo.hasNextLine()) {
                String[] campos = archivo.nextLine().split(",");
                int subtotal = Integer.parseInt(campos[1]) * Integer.parseInt(campos[2]);
                System.out.println(campos[0] + ": $" + subtotal);
                total += subtotal;
            }
            System.out.println("Total: $" + total);
        }
    }
}
```

```output
pan: $14400
leche: $4950
queso: $9180
Total: $28530
```

Aquí `main` declara `throws FileNotFoundException` en vez de atraparla: si el archivo no existiera, el programa se detendría con esa excepción. Sirve para programas cortos; en uno de verdad, conviene atraparla y explicar qué pasó.

```pip
idea: "En un CSV, salta el encabezado y corta cada línea por las comas. Lo que obtienes son textos: conviértelos antes de calcular."
question: Con la línea «leche,5,990», ¿qué es campos[1]?
options:
  - El texto leche
  - El texto 5
  - El número 5
answer: 1
explain: split entrega siempre textos, y las posiciones parten en 0.
```

## Con BufferedReader

Otra forma clásica, muy común en código antiguo y en muchos cursos, es un `BufferedReader` sobre un `FileReader`. Su método `readLine()` entrega la línea siguiente, o `null` cuando el archivo se acabó:

```java run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader lector = new BufferedReader(new FileReader("notas.txt"))) {
            String linea;
            int numero = 0;
            while ((linea = lector.readLine()) != null) {
                numero++;
                System.out.println(numero + ". " + linea);
            }
        } catch (IOException e) {
            System.out.println("No pude leer notas.txt");
        }
    }
}
```

```output
1. Ana 6.5
2. Luis 4.0
3. Marta 5.8
4. Diego 3.1
```

La condición `(linea = lector.readLine()) != null` hace dos cosas: guarda la línea en `linea` y revisa que no sea `null`. Los métodos de `BufferedReader` lanzan `IOException`, que también cubre al `FileNotFoundException`, su subclase.

## Si el archivo no existe

```java run
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner archivo = new Scanner(new File("notas-2025.txt"))) {
            System.out.println(archivo.nextLine());
        } catch (FileNotFoundException e) {
            System.out.println("No existe notas-2025.txt");
        }
    }
}
```

```output
No existe notas-2025.txt
```

El mensaje que trae esta excepción depende del sistema operativo, incluso de su idioma, así que es mejor escribir uno propio. Si solo quieres saber si un archivo está, `new File("notas.txt").exists()` lo dice sin abrirlo.

```quiz
question: ¿Qué entrega readLine() de un BufferedReader cuando ya leyó todas las líneas del archivo?
options:
  - Un texto vacío
  - null
  - Lanza una excepción
  - La última línea otra vez
answer: 1
explain: readLine() entrega null al final del archivo. Por eso el ciclo pregunta si la línea es null, y no si está vacía, porque un archivo puede tener líneas vacías en medio.
```
