---
title: Fracciones
difficulty: media
minutes: 15
tags:
  - constructores
  - métodos que devuelven objetos
summary: Suma y multiplica fracciones que se simplifican solas.
hints:
  - El máximo común divisor se calcula con el algoritmo de Euclides. Mientras b no sea 0, el par (a, b) pasa a ser (b, a % b), y al final a es el mcd.
  - text: El constructor divide el numerador y el denominador por su mcd. Así toda fracción nace simplificada.
    after: 2
  - text: 'sumar devuelve un objeto nuevo: return new Fraccion(num * otra.den + otra.num * den, den * otra.den);'
    after: 3
tests:
  - in: 1 2 1 3
    out: |
      Suma: 5/6
      Producto: 1/6
  - in: 3 4 1 4
    out: |
      Suma: 1
      Producto: 3/16
  - in: 2 6 4 8
    hidden: true
    out: |
      Suma: 5/6
      Producto: 1/6
  - in: 5 1 7 1
    hidden: true
    out: |
      Suma: 12
      Producto: 35
---

Escribe una clase `Fraccion` con un numerador y un denominador enteros positivos. El constructor guarda la fracción ya simplificada. Agrega:

- `Fraccion sumar(Fraccion otra)` y `Fraccion multiplicar(Fraccion otra)`, que devuelven una fracción nueva sin cambiar las originales;
- `String texto()`, que entrega `num/den`, o solo el numerador si el denominador es 1.

Lee dos fracciones como cuatro enteros, `a b c d`, que representan a/b y c/d, y muestra su suma y su producto.

Con la entrada `1 2 1 3`, la salida es:

```output
Suma: 5/6
Producto: 1/6
```

Con `3 4 1 4`:

```output
Suma: 1
Producto: 3/16
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Fraccion {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Fraccion {
    int num;
    int den;

    Fraccion(int num, int den) {
        int g = mcd(num, den);
        this.num = num / g;
        this.den = den / g;
    }

    static int mcd(int a, int b) {
        while (b != 0) {
            int resto = a % b;
            a = b;
            b = resto;
        }
        return a;
    }

    Fraccion sumar(Fraccion otra) {
        return new Fraccion(num * otra.den + otra.num * den, den * otra.den);
    }

    Fraccion multiplicar(Fraccion otra) {
        return new Fraccion(num * otra.num, den * otra.den);
    }

    String texto() {
        if (den == 1) {
            return "" + num;
        }
        return num + "/" + den;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Fraccion f = new Fraccion(sc.nextInt(), sc.nextInt());
        Fraccion g = new Fraccion(sc.nextInt(), sc.nextInt());
        System.out.println("Suma: " + f.sumar(g).texto());
        System.out.println("Producto: " + f.multiplicar(g).texto());
    }
}
```

<!-- explicacion -->
Como el constructor simplifica, cualquier fracción que se cree, incluidas las que devuelven `sumar` y `multiplicar`, queda simplificada sin repetir código. `mcd` es `static` porque no usa los atributos de ninguna fracción: es una ayuda de la clase, como los métodos del módulo anterior. Llamadas encadenadas como `f.sumar(g).texto()` funcionan porque `sumar` devuelve un objeto, y a ese objeto se le pide su texto.

<!-- pasos -->
1. En el constructor, busca el mayor número que divide a los dos y divide ambos por él.
2. Para sumar, multiplica cada numerador por el denominador de la otra y suma. Abajo va el producto de los denominadores.
3. Para multiplicar, va arriba por arriba y abajo por abajo.
4. Las dos operaciones entregan una fracción nueva, que se simplifica sola al crearse.
5. El texto muestra solo el numerador cuando el denominador es 1.

<!-- ojo -->
Las fracciones originales no cambian: cada operación crea otra.

<!-- pregunta -->
```quiz
question: ¿Cuánto es 1/2 + 1/4, ya simplificado?
options:
  - "2/6"
  - "6/8"
  - "3/4"
answer: 2
explain: Al cruzar queda 4 + 2 sobre 8. Dividiendo todo por 2 da 3/4.
```
