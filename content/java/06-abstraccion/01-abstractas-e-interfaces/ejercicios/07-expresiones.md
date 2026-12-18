---
title: Árbol de expresiones
difficulty: dificil
minutes: 20
tags:
  - abstract
  - pilas
  - recursión
summary: Arma un árbol de objetos desde una expresión en notación postfija y lo evalúa.
hints:
  - La clase abstracta Expr tiene valor() y texto(). Numero es una hoja; Operacion guarda dos Expr, la izquierda y la derecha, y las subclases Suma, Resta y Producto dicen su símbolo y cómo operar.
  - text: Lee los elementos de la línea con split(" "). Un número entra a la pila como Numero; un operador saca dos expresiones, primero la derecha y después la izquierda, y mete la operación nueva.
    after: 2
  - text: El texto de una operación es "(" + izq.texto() + " " + simbolo() + " " + der.texto() + ")", y su valor llama a valor() de sus dos partes.
    after: 3
tests:
  - in: |-
      3 4 + 2 *
      5 1 2 + 4 * + 3 -
      7
    out: |
      ((3 + 4) * 2) = 14
      ((5 + ((1 + 2) * 4)) - 3) = 14
      7 = 7
  - in: 10 2 -
    out: |
      (10 - 2) = 8
  - in: |-
      2 3 4 * *
      1 2 - 3 -
    hidden: true
    out: |
      (2 * (3 * 4)) = 24
      ((1 - 2) - 3) = -4
---

En notación postfija, el operador va después de sus dos operandos: `3 4 +` es 3 + 4. Así no hacen falta paréntesis: `3 4 + 2 *` es (3 + 4) × 2. Escribe una clase abstracta `Expr` con los métodos `valor()` y `texto()`, una subclase para los números y otras para la suma, la resta y la multiplicación, que guardan sus dos partes como `Expr`.

Lee expresiones postfijas, una por línea, con los elementos separados por un espacio y números enteros no negativos. Por cada una, arma el árbol con una pila y muestra la expresión con paréntesis y su valor.

Con esta entrada:

```text
3 4 + 2 *
5 1 2 + 4 * + 3 -
7
```

la salida es:

```output
((3 + 4) * 2) = 14
((5 + ((1 + 2) * 4)) - 3) = 14
7 = 7
```

<!-- solucion -->
```java
import java.util.ArrayDeque;
import java.util.Scanner;

abstract class Expr {
    public abstract int valor();

    public abstract String texto();
}

class Numero extends Expr {
    private int n;

    public Numero(int n) {
        this.n = n;
    }

    @Override
    public int valor() {
        return n;
    }

    @Override
    public String texto() {
        return "" + n;
    }
}

abstract class Operacion extends Expr {
    private Expr izq;
    private Expr der;

    public Operacion(Expr izq, Expr der) {
        this.izq = izq;
        this.der = der;
    }

    protected abstract String simbolo();

    protected abstract int operar(int a, int b);

    @Override
    public int valor() {
        return operar(izq.valor(), der.valor());
    }

    @Override
    public String texto() {
        return "(" + izq.texto() + " " + simbolo() + " " + der.texto() + ")";
    }
}

class Suma extends Operacion {
    public Suma(Expr izq, Expr der) {
        super(izq, der);
    }

    @Override
    protected String simbolo() {
        return "+";
    }

    @Override
    protected int operar(int a, int b) {
        return a + b;
    }
}

class Resta extends Operacion {
    public Resta(Expr izq, Expr der) {
        super(izq, der);
    }

    @Override
    protected String simbolo() {
        return "-";
    }

    @Override
    protected int operar(int a, int b) {
        return a - b;
    }
}

class Producto extends Operacion {
    public Producto(Expr izq, Expr der) {
        super(izq, der);
    }

    @Override
    protected String simbolo() {
        return "*";
    }

    @Override
    protected int operar(int a, int b) {
        return a * b;
    }
}

public class Main {
    static Expr armar(String linea) {
        ArrayDeque<Expr> pila = new ArrayDeque<>();
        for (String t : linea.split(" ")) {
            if (t.equals("+") || t.equals("-") || t.equals("*")) {
                Expr der = pila.pop();
                Expr izq = pila.pop();
                if (t.equals("+")) {
                    pila.push(new Suma(izq, der));
                } else if (t.equals("-")) {
                    pila.push(new Resta(izq, der));
                } else {
                    pila.push(new Producto(izq, der));
                }
            } else {
                pila.push(new Numero(Integer.parseInt(t)));
            }
        }
        return pila.pop();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextLine()) {
            Expr e = armar(sc.nextLine().trim());
            System.out.println(e.texto() + " = " + e.valor());
        }
    }
}
```

<!-- explicacion -->
Cada operación guarda dos expresiones que pueden ser números u otras operaciones, así que el árbol puede crecer sin límite. `valor()` y `texto()` son recursivos sin que se note: una operación les pide lo mismo a sus dos partes, y los números terminan la cadena. `Operacion` es abstracta y escribe una sola vez lo común, y cada subclase solo aporta su símbolo y su cuenta. Así funcionan las calculadoras y los compiladores por dentro.

Este es el diagrama de clases de la solución:

```text
           +-------------------------------+
           | Expr {abstracta}              |
           +-------------------------------+
           | + valor(): int {abstracto}    |
           | + texto(): String {abstracto} |
           +-------------------------------+
                           ^
                           |
          +----------------+-----------------+
          |                                  |
+-------------------+  +-------------------------------------------+
| Numero            |  | Operacion {abstracta}                     |
+-------------------+  +-------------------------------------------+
| - n: int          |  | - izq: Expr                               |
+-------------------+  | - der: Expr                               |
| + valor(): int    |  +-------------------------------------------+
| + texto(): String |  | # simbolo(): String {abstracto}           |
+-------------------+  | # operar(a: int, b: int): int {abstracto} |
                       | + valor(): int                            |
                       | + texto(): String                         |
                       +-------------------------------------------+
                                             ^
                                             |
                               +-------------+-------------+
                               |             |             |
                          +----------+  +----------+  +----------+
                          | Suma     |  | Resta    |  | Producto |
                          +----------+  +----------+  +----------+
```
