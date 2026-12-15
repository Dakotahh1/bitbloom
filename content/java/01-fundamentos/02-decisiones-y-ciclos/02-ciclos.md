---
title: while, do-while y for
minutes: 15
---

Los tres ciclos de C existen en Java y se escriben igual.

## while

Repite mientras la condición se cumpla. Sirve cuando no sabes cuántas vueltas vas a dar, por ejemplo al contar las cifras de un número:

```java run
public class Main {
    public static void main(String[] args) {
        int n = 40213;
        int cifras = 0;
        while (n > 0) {
            n = n / 10;
            cifras++;
        }
        System.out.println("Cifras: " + cifras);
    }
}
```

```output
Cifras: 5
```

## Leer hasta que se acaben los datos

`sc.hasNextInt()` responde si lo que viene es un entero, sin leerlo. Con un `while`, el programa lee números hasta que se acaben o hasta que aparezca algo que no es un número:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int suma = 0;
        while (sc.hasNextInt()) {
            suma += sc.nextInt();
        }
        System.out.println("Suma: " + suma);
    }
}
```

Para probarlo, escribe varios números y después presiona **Fin de datos**, que le avisa al programa que no vienen más. Existen también `hasNext()`, `hasNextDouble()` y `hasNextLine()`.

## do-while

Primero ejecuta el bloque y después revisa la condición, así que da al menos una vuelta. Es el ciclo natural para pedir un dato hasta que sea válido:

```java run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int nota;
        do {
            System.out.print("Nota entre 1 y 7: ");
            nota = sc.nextInt();
        } while (nota < 1 || nota > 7);
        System.out.println("Registrada: " + nota);
    }
}
```

`nota` se declara antes del ciclo porque la condición del `while` está fuera de las llaves, y una variable declarada dentro de un bloque solo existe dentro de él.

## for

Cuando sabes cuántas vueltas das, `for` junta todo en una línea: el inicio, la condición y el paso. La variable declarada en el `for` existe solo dentro del ciclo:

```java run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.print(i * j + " ");
            }
            System.out.println();
        }
    }
}
```

```output
1 2 3
2 4 6
3 6 9
```

## break y continue

`break` sale del ciclo en el acto y `continue` salta a la vuelta siguiente:

```java run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) {
                continue;
            }
            if (i > 7) {
                break;
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

```output
1 2 4 5 7
```

```quiz
question: ¿Cuántas veces se ejecuta el bloque de do { ... } while (false);?
options:
  - Ninguna
  - Una
  - Infinitas
  - No compila
answer: 1
explain: do-while revisa la condición después de cada vuelta, así que la primera siempre ocurre. Después la condición es falsa y el ciclo termina.
```
