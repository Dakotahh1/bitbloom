---
title: Atrapar errores con try y catch
minutes: 20
---

Algunos errores solo aparecen cuando el programa corre: alguien escribe `hola` donde se esperaba un número, o un divisor llega en cero. Java representa cada uno de esos problemas con un objeto llamado **excepción**. Si nadie la maneja, el programa se detiene y muestra cuál fue y en qué línea:

```java run error
public class Main {
    public static void main(String[] args) {
        int total = 100;
        int personas = 0;
        System.out.println("Calculando...");
        System.out.println(total / personas);
        System.out.println("Esta línea nunca se ejecuta");
    }
}
```

La división por cero lanza un `ArithmeticException`, y lo que venía después no se ejecuta.

## try y catch

Para manejar una excepción, el código que puede fallar va dentro de un bloque `try`, y lo que hay que hacer si falla va en un `catch` con el tipo de excepción:

```java run
public class Main {
    public static void main(String[] args) {
        String[] datos = {"42", "siete", "-3", "4.5"};
        int suma = 0;
        for (String d : datos) {
            try {
                int n = Integer.parseInt(d);
                suma += n;
                System.out.println("Sumé " + n);
            } catch (NumberFormatException e) {
                System.out.println(d + " no es un entero");
            }
        }
        System.out.println("Suma: " + suma);
    }
}
```

```output
Sumé 42
siete no es un entero
Sumé -3
4.5 no es un entero
Suma: 39
```

- `Integer.parseInt` lanza un `NumberFormatException` si el texto no es un entero.
- Cuando una línea del `try` lanza la excepción, el resto del `try` se salta: con `"siete"`, el `suma += n` y el `println` no se ejecutan.
- El programa salta al `catch`, ejecuta su bloque y sigue después de él, como si nada. Por eso el ciclo continúa con el dato siguiente.
- `e` es el objeto de la excepción. `e.getMessage()` entrega su descripción: la de un `ArithmeticException` es `/ by zero`.

```pip
idea: Si una línea del try falla, el resto del try se salta y el programa sigue en el catch.
question: ¿Y si ninguna línea del try falla?
options:
  - El catch se ejecuta igual, al final
  - El catch se salta
  - El catch muestra un mensaje vacío
answer: 1
explain: El catch corre solo cuando aparece una excepción de su tipo.
```

## Datos del teclado

`nextInt` lanza un `InputMismatchException` si lo que viene no es un entero. El dato malo **sigue esperando** en la entrada, así que hay que sacarlo con `next()`; si no, el siguiente `nextInt` vuelve a encontrarlo y falla otra vez. Ejecuta este ejemplo y prueba escribir una palabra antes de tu edad:

```java run
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int edad = 0;
        boolean listo = false;
        while (!listo) {
            System.out.print("Edad: ");
            try {
                edad = sc.nextInt();
                listo = true;
            } catch (InputMismatchException e) {
                System.out.println(sc.next() + " no es un número");
            }
        }
        System.out.println("Tienes " + edad + " años");
    }
}
```

## Varios catch y finally

Un `try` puede tener varios `catch`, y se usa el primero cuyo tipo calce con la excepción. Si dos excepciones se manejan igual, se juntan con `|`. El bloque `finally` se ejecuta siempre al final, haya fallado o no, y sirve para cerrar lo que se abrió:

```java run
public class Main {
    public static void main(String[] args) {
        String[] divisores = {"4", "cero", "0"};
        for (String d : divisores) {
            try {
                int n = Integer.parseInt(d);
                System.out.println("100 / " + n + " = " + 100 / n);
            } catch (NumberFormatException | ArithmeticException e) {
                System.out.println("No pude dividir por " + d);
            } finally {
                System.out.println("Listo con " + d);
            }
        }
    }
}
```

```output
100 / 4 = 25
Listo con 4
No pude dividir por cero
Listo con cero
No pude dividir por 0
Listo con 0
```

## La familia de las excepciones

Las excepciones son clases, y se organizan con herencia:

```text
Throwable
├── Error                          fallas graves de la máquina; no se atrapan
└── Exception
    ├── IOException                problemas con archivos
    │   └── FileNotFoundException
    └── RuntimeException           errores de datos o de programación
        ├── ArithmeticException
        ├── IllegalArgumentException
        │   └── NumberFormatException
        ├── NoSuchElementException
        │   └── InputMismatchException
        ├── IndexOutOfBoundsException
        └── NullPointerException
```

Un `catch` atrapa su tipo y todas sus subclases: `catch (IllegalArgumentException e)` también atrapa un `NumberFormatException`. Por eso, si hay varios `catch`, los tipos más específicos van primero. `catch (Exception e)` atrapa casi todo, y justamente por eso conviene evitarlo: esconde también los errores que no esperabas.

```pip
idea: Un catch atrapa su tipo y todo lo que hereda de él. Por eso los más específicos van primero.
question: ¿Cuál de estos no atrapa un NumberFormatException?
options:
  - catch (IllegalArgumentException e)
  - catch (RuntimeException e)
  - catch (ArithmeticException e)
answer: 2
explain: "Está en otra rama de la familia: ninguna hereda de la otra."
```

## Lo que no se atrapa: se evita

Un índice fuera del arreglo (`ArrayIndexOutOfBoundsException`) o un método llamado sobre `null` (`NullPointerException`) no son problemas de los datos, sino errores del programa. No se atrapan: se corrigen, revisando antes con un `if` que `i < arreglo.length` o que la variable no sea `null`. En general, si puedes revisar un caso común con un `if`, hazlo; las excepciones son para lo que no puedes prever.

```pip
idea: Si lo puedes revisar con un if, revísalo. try y catch son para lo que no puedes prever.
```

```quiz
question: En try { a(); b(); } catch (Exception e) { c(); } d();, el método a() lanza una excepción. ¿Qué se ejecuta después?
options:
  - b(), c() y d()
  - c() y d()
  - Solo c()
  - b() y d()
answer: 1
explain: Cuando a() falla, el resto del try se salta, así que b() no se ejecuta. El programa pasa al catch, ejecuta c() y sigue normalmente con d().
```
