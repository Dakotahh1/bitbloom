---
title: Métodos
minutes: 15
---

Un método es lo que en C llamabas función: un bloque con nombre que recibe datos, hace un trabajo y puede devolver un resultado. En Java, los métodos se escriben dentro de la clase, al lado de `main`:

```java run
public class Main {
    static int cuadrado(int x) {
        return x * x;
    }

    static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void main(String[] args) {
        System.out.println(cuadrado(7));
        saludar("Pip");
    }
}
```

```output
49
Hola, Pip
```

La primera línea de un método dice todo lo que necesitas saber para usarlo:

- `static`: el método pertenece a la clase y se puede llamar sin crear objetos. Lo vas a entender bien en el módulo de objetos; por ahora, los métodos que llames desde `main` llevan `static`.
- `int`: el tipo de lo que devuelve. `void` significa que no devuelve nada.
- `cuadrado(int x)`: el nombre y los parámetros, cada uno con su tipo.

A diferencia de C, no hace falta escribir el método antes de usarlo ni declarar prototipos: Java lee la clase completa antes de compilar.

```pip
idea: "La primera línea de un método lo dice todo: qué entrega, cómo se llama y qué recibe."
question: ¿Qué entrega static double promedio(int a, int b)?
options:
  - Un int
  - Un double
  - Nada
answer: 1
explain: El tipo que va antes del nombre es el de lo que entrega. Los dos int son lo que recibe.
```

## return

`return` entrega el resultado y termina el método en el acto, aunque queden líneas abajo. Un método que no es `void` tiene que devolver algo en todos los caminos posibles; si a uno le falta, el programa no compila:

```java run
public class Main {
    static String clasificar(int edad) {
        if (edad < 13) {
            return "niño";
        }
        if (edad < 18) {
            return "adolescente";
        }
        return "adulto";
    }

    public static void main(String[] args) {
        System.out.println(clasificar(9));
        System.out.println(clasificar(15));
        System.out.println(clasificar(40));
    }
}
```

```output
niño
adolescente
adulto
```

## Los parámetros son copias

Cuando llamas a un método con una variable de tipo primitivo, el método recibe una copia de su valor. Si la cambia, la original queda igual:

```java run
public class Main {
    static void duplicar(int n) {
        n = n * 2;
        System.out.println("Dentro: " + n);
    }

    public static void main(String[] args) {
        int puntos = 10;
        duplicar(puntos);
        System.out.println("Fuera: " + puntos);
    }
}
```

```output
Dentro: 20
Fuera: 10
```

Para que el cambio salga del método, devuélvelo y guárdalo: `puntos = duplicar(puntos);`, con un `duplicar` que haga `return n * 2;`. Las variables declaradas dentro de un método tampoco existen fuera de él.

```pip
idea: El método recibe una copia del número, y cambiarla no cambia el original. Devuelve el resultado y guárdalo.
question: puntos vale 10 y duplicar devuelve n * 2. ¿Cuánto vale puntos después de escribir duplicar(puntos);?
options:
  - "10"
  - "20"
  - No compila
answer: 0
explain: El método entrega 20, pero nadie lo guarda. Falta escribir puntos = duplicar(puntos);
```

## Sobrecarga

En Java, dos métodos pueden llamarse igual si reciben parámetros distintos. Se llama **sobrecarga**, y el compilador elige cuál usar según lo que le pases:

```java run
public class Main {
    static int mayor(int a, int b) {
        return a > b ? a : b;
    }

    static int mayor(int a, int b, int c) {
        return mayor(mayor(a, b), c);
    }

    static double mayor(double a, double b) {
        return a > b ? a : b;
    }

    public static void main(String[] args) {
        System.out.println(mayor(3, 8));
        System.out.println(mayor(3, 8, 5));
        System.out.println(mayor(2.5, 1.5));
    }
}
```

```output
8
8
2.5
```

`System.out.println` es el ejemplo más conocido: hay una versión para `int`, otra para `double`, otra para `String` y así.

## Un método que se llama a sí mismo

Igual que en C, un método puede llamarse a sí mismo. Se llama **recursión**, y necesita un caso que no vuelva a llamar, o no termina nunca:

```java run
public class Main {
    static long factorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));
        System.out.println(factorial(20));
    }
}
```

```output
120
2432902008176640000
```

Si te falta el caso base, Java se detiene con un `StackOverflowError`: se acabó la memoria para tantas llamadas pendientes.

```quiz
question: ¿Qué pasa al compilar un método static int signo(int n) que tiene if (n > 0) return 1; if (n < 0) return -1; y nada más?
options:
  - Compila y devuelve 0 cuando n es 0
  - No compila, porque falta un return para cuando n es 0
  - Compila, pero el programa se detiene cuando n es 0
  - Compila y devuelve basura cuando n es 0
answer: 1
explain: Java revisa que un método con tipo devuelva algo en todos los caminos. Cuando n es 0 no se cumple ningún if y no hay return, así que javac lo rechaza con missing return statement.
```
