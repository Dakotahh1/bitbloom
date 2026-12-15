---
title: Leer datos con Scanner
minutes: 15
---

Para leer lo que escribe el usuario se usa un `Scanner`, una clase de la biblioteca de Java. Como no viene cargada, se importa en la primera línea del archivo:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("¿Cómo te llamas? ");
        String nombre = sc.nextLine();
        System.out.print("¿Cuántos años tienes? ");
        int edad = sc.nextInt();
        System.out.println(nombre + ", en cinco años vas a tener " + (edad + 5));
    }
}
```

Al ejecutarlo, el programa se detiene en cada lectura y espera un dato. Escríbelo y presiona Enter.

- `import java.util.Scanner;` trae la clase `Scanner` del paquete `java.util`. Sin esa línea, el compilador no la encuentra.
- `new Scanner(System.in)` crea un lector conectado al teclado. Basta uno para todo el programa.

## Qué lee cada método

| Método | Lee |
| --- | --- |
| `sc.nextInt()` | un `int` |
| `sc.nextDouble()` | un `double` |
| `sc.next()` | una palabra: lo que hay hasta el siguiente espacio o salto de línea |
| `sc.nextLine()` | el resto de la línea, con espacios incluidos |
| `sc.nextBoolean()` | `true` o `false` |

`nextInt`, `nextDouble` y `next` se saltan los espacios y saltos de línea antes del dato, así que da lo mismo si el usuario escribe `3 4` en una línea o cada número en la suya.

Si el usuario escribe algo que no calza, por ejemplo `hola` cuando el programa espera un `int`, el programa se detiene con un `InputMismatchException`. Más adelante vas a aprender a atrapar ese error.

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

Sin la línea del medio, `nombre` queda vacío. Cuando mezcles lecturas de números y de líneas completas, recuerda esa llamada extra.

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
> Bitbloom usa el punto decimal: `3.5`. En un computador configurado en español, `Scanner` espera una coma (`3,5`) y `printf` muestra comas. Si en NetBeans `nextDouble` falla con `3.5`, crea el lector así: `new Scanner(System.in).useLocale(java.util.Locale.US)`.

> [!TIP]
> Los mensajes como "¿Cómo te llamas?" ayudan a quien usa el programa, pero el corrector de Bitbloom los ignora. En los ejercicios puedes ponerlos o no.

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
