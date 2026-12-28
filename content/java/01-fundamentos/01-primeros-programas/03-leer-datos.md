---
title: Leer datos del teclado
minutes: 20
---

Para leer lo que escribe el usuario hace falta un objeto que lea por ti. En el ramo se usa un `BufferedReader`, que entrega la entrada línea por línea:

```java run
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        System.out.print("¿Cómo te llamas? ");
        String nombre = lector.readLine();
        System.out.print("¿Cuántos años tienes? ");
        int edad = Integer.parseInt(lector.readLine());
        System.out.println(nombre + ", en cinco años vas a tener " + (edad + 5));
    }
}
```

Al ejecutarlo, el programa se detiene en cada lectura y espera una línea. Escríbela y presiona Enter.

Hay cuatro piezas nuevas, y se escriben igual en todos los programas que leen:

- `import java.io.*;` trae las clases del paquete `java.io`, las de entrada y salida. Sin esa línea, el compilador no conoce a `BufferedReader`.
- `throws IOException`, después de los parámetros de `main`, avisa que leer podría fallar. Java obliga a escribirlo: si falta, el programa no compila. Qué hacer con un error así llega en el módulo de excepciones.
- `new BufferedReader(new InputStreamReader(System.in))` crea el lector. `System.in` es el teclado y entrega bytes, `InputStreamReader` los convierte en caracteres y `BufferedReader` los junta en líneas. Basta uno para todo el programa.
- `lector.readLine()` lee una línea y la entrega como `String`, con sus espacios y sin el salto de línea del final.

## De texto a número

`readLine` siempre entrega un texto, aunque el usuario escriba un número. Para calcular con él hay que convertirlo:

| Para leer | Se escribe |
| --- | --- |
| un `String` | `lector.readLine()` |
| un `int` | `Integer.parseInt(lector.readLine())` |
| un `long` | `Long.parseLong(lector.readLine())` |
| un `double` | `Double.parseDouble(lector.readLine())` |
| un `char` | `lector.readLine().charAt(0)` |

Se lee de adentro hacia afuera: `readLine` lee la línea y `parseInt` convierte lo que recibió. También puedes hacerlo en dos pasos y guardar el texto en una variable:

```java run
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        System.out.print("Precio del kilo: ");
        String texto = lector.readLine();
        double precio = Double.parseDouble(texto);
        System.out.print("Kilos: ");
        int kilos = Integer.parseInt(lector.readLine());
        System.out.println("Total: " + precio * kilos);
    }
}
```

```pip
idea: "`readLine` siempre entrega un texto. Si el dato es un número, conviértelo antes de calcular con él."
question: Lees 5 con readLine y le sumas 1 sin convertirlo. ¿Qué obtienes?
options:
  - "6"
  - "51"
  - Un error
answer: 1
explain: "Un texto más un número da un texto: el 1 queda pegado al 5."
```

Si el texto no es un número, como `hola`, `4.5` para `parseInt` o una línea vacía, el programa se detiene con un `NumberFormatException`. Los espacios también cuentan: `" 42"` no es un número para `parseInt`. Más adelante vas a aprender a atrapar ese error.

## La otra forma: Scanner

En muchos libros vas a ver un `Scanner`, que no lee por líneas sino dato por dato, y entrega cada uno ya convertido:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Base y altura: ");
        int base = sc.nextInt();
        int altura = sc.nextInt();
        System.out.println("Área: " + base * altura);
    }
}
```

| Método | Lee |
| --- | --- |
| `sc.nextInt()` | un `int` |
| `sc.nextDouble()` | un `double` |
| `sc.next()` | una palabra: lo que hay hasta el siguiente espacio o salto de línea |
| `sc.nextLine()` | el resto de la línea, con espacios incluidos |

`nextInt`, `nextDouble` y `next` se saltan los espacios y saltos de línea antes del dato, así que da lo mismo si el usuario escribe `3 4` en una línea o cada número en la suya. Con `BufferedReader`, para separar los datos de una misma línea hay que cortarla, y eso llega con los arreglos.

En los ejercicios puedes usar el que quieras. La plantilla trae uno listo: `BufferedReader` si los datos vienen uno por línea y `Scanner` si vienen varios juntos.

## La trampa de nextLine

`nextInt` lee el número y deja el salto de línea que viene después. Si justo después llamas a `nextLine`, lee ese resto vacío:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int edad = sc.nextInt();
        sc.nextLine(); // se come el salto de línea que dejó nextInt
        String nombre = sc.nextLine();
        System.out.println(nombre + " tiene " + edad + " años");
    }
}
```

Sin la línea del medio, `nombre` queda vacío. Con `BufferedReader` esto no pasa, porque cada `readLine` se lleva la línea completa.

```pip
idea: "`nextInt` lee el número y deja el Enter. Si después quieres una línea completa, gasta ese Enter con un `nextLine` de más."
```

## Mostrar con formato: printf

`System.out.printf` funciona como `printf` de C. Para el salto de línea se usa `%n`:

```java run
public class Main {
    public static void main(String[] args) {
        double precio = 1990;
        int cantidad = 3;
        System.out.printf("Total: %.2f%n", precio * cantidad);
        System.out.printf("%s compró %d unidades%n", "Ana", cantidad);
        System.out.printf("[%5d]%n", 42);
    }
}
```

```output
Total: 5970.00
Ana compró 3 unidades
[   42]
```

| Formato | Para |
| --- | --- |
| `%d` | enteros (`int`, `long`) |
| `%.2f` | decimales, con 2 después del punto |
| `%s` | textos (y cualquier otra cosa) |
| `%5d` | un entero en 5 espacios, alineado a la derecha |
| `%02d` | un entero de al menos 2 cifras, con ceros a la izquierda |

`String.format` usa los mismos formatos, pero en vez de mostrar el texto lo entrega: `String linea = String.format("%.1f", 3.14159);`.

> [!NOTE]
> Bitbloom usa el punto decimal: `3.5`. `Double.parseDouble` siempre lo espera, pero en un computador configurado en español `Scanner` pide una coma (`3,5`) y `printf` muestra comas. Si en NetBeans `nextDouble` falla con `3.5`, crea el lector así: `new Scanner(System.in).useLocale(java.util.Locale.US)`.

> [!TIP]
> Los mensajes como "¿Cómo te llamas?" ayudan a quien usa el programa, pero el corrector de Bitbloom los ignora. En los ejercicios puedes ponerlos o no.

```quiz
question: Con BufferedReader lector ya creado, ¿qué pasa con int n = lector.readLine(); si el usuario escribe 8?
options:
  - n queda en 8
  - No compila, porque readLine entrega un String
  - El programa se detiene con un NumberFormatException
  - n queda con el código del carácter 8
answer: 1
explain: readLine siempre entrega un String, y un texto no se guarda en un int. Hay que convertirlo, con Integer.parseInt(lector.readLine()).
```

```quiz
question: Después de int n = sc.nextInt(); el usuario escribió "8" y Enter. ¿Qué entrega la siguiente llamada a sc.nextLine()?
options:
  - El texto "8"
  - Un texto vacío
  - La siguiente línea que escriba el usuario
  - Un error
answer: 1
explain: nextInt leyó el 8 y dejó el salto de línea. nextLine lee lo que queda de esa línea, que está vacío.
```
