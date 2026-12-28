---
title: while, do-while y for
minutes: 20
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

Cuando no quedan líneas, `readLine()` devuelve `null`, que significa "ningún texto". Para leer todo lo que venga, lee una línea antes del ciclo y otra al final de cada vuelta:

```java run
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int suma = 0;
        String linea = lector.readLine();
        while (linea != null) {
            suma += Integer.parseInt(linea);
            linea = lector.readLine();
        }
        System.out.println("Suma: " + suma);
    }
}
```

Para probarlo, escribe un número por línea y después presiona **Fin de datos**, que le avisa al programa que no vienen más. Con `null` sí se compara con `!=`: no preguntas qué letras tiene el texto, sino si hay un texto.

En muchos programas vas a encontrar la misma idea en una sola línea: `while ((linea = lector.readLine()) != null)`. Los paréntesis de adentro leen y guardan primero, y después se compara.

```pip
idea: "`readLine` entrega `null` cuando ya no quedan líneas. Esa es la señal para terminar el ciclo."
question: El usuario presiona Enter sin escribir nada. ¿Qué entrega readLine?
options:
  - "null"
  - Un texto vacío
  - Un error
answer: 1
explain: Hubo una línea, aunque vacía. El null llega recién cuando no quedan más.
```

Con un `Scanner`, `sc.hasNextInt()` responde si lo que viene es un entero, sin leerlo. El ciclo se detiene cuando se acaban los datos y también cuando aparece algo que no es un número:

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

Existen también `hasNext()`, `hasNextDouble()` y `hasNextLine()`.

## do-while

Primero ejecuta el bloque y después revisa la condición, así que da al menos una vuelta. Es el ciclo natural para pedir un dato hasta que sea válido:

```java run
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int nota;
        do {
            System.out.print("Nota entre 1 y 7: ");
            nota = Integer.parseInt(lector.readLine());
        } while (nota < 1 || nota > 7);
        System.out.println("Registrada: " + nota);
    }
}
```

`nota` se declara antes del ciclo porque la condición del `while` está fuera de las llaves, y una variable declarada dentro de un bloque solo existe dentro de él.

```pip
idea: Lo que declaras entre llaves existe solo ahí. Si lo necesitas después del ciclo, decláralo antes.
```

## Un menú

Un `do-while` con un `switch` adentro es la forma clásica de un menú. Muestra las opciones, lee una, la atiende y vuelve a empezar hasta que se elige salir:

```java run
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int vasos = 0;
        int opcion;
        do {
            System.out.print("1 tomar un vaso, 2 ver cuántos van, 0 salir: ");
            opcion = Integer.parseInt(lector.readLine());
            switch (opcion) {
                case 1:
                    vasos++;
                    break;
                case 2:
                    System.out.println("Vas en " + vasos);
                    break;
                case 0:
                    System.out.println("Hasta mañana");
                    break;
                default:
                    System.out.println("Esa opción no existe");
            }
        } while (opcion != 0);
    }
}
```

Ojo con los `break`: dentro de un `switch` salen del `switch`, no del ciclo. Lo que termina el menú es la condición del `while`.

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
