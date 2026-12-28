---
title: Calculadora con lambdas
difficulty: media
minutes: 12
tags:
  - interfaces funcionales
  - lambdas
summary: Guarda cada operación como una lambda en un mapa.
hints:
  - Declara interface Operacion { int aplicar(int a, int b); } y un HashMap<String, Operacion> con una lambda por símbolo.
  - text: Para la potencia, un for que multiplica, o (int) Math.pow(a, b). La lambda puede tener un bloque entre llaves con return.
    after: 2
  - text: La división por cero se revisa antes de llamar a la operación.
    after: 3
tests:
  - in: |-
      3 + 4
      10 / 3
      2 ^ 10
      7 % 2
      5 / 0
      6 * -2
    out: |
      3 + 4 = 7
      10 / 3 = 3
      2 ^ 10 = 1024
      Operador desconocido: %
      No se puede dividir por cero
      6 * -2 = -12
  - in: 1 - 1
    out: |
      1 - 1 = 0
  - in: |-
      100 % 7
      0 ^ 0
      -9 / 2
    hidden: true
    out: |
      Operador desconocido: %
      0 ^ 0 = 1
      -9 / 2 = -4
---

Escribe una interfaz funcional `Operacion` y guarda en un mapa una lambda por cada operador: `+`, `-`, `*`, `/` (división entera) y `^` (potencia, con exponente de 0 en adelante). Lee operaciones hasta que se acabe la entrada, cada una como `a operador b`, y muestra el resultado. Si el operador no está en el mapa, muestra `Operador desconocido: ` y el operador; si es una división por cero, `No se puede dividir por cero`.

Con esta entrada:

```text
3 + 4
10 / 3
2 ^ 10
7 % 2
5 / 0
6 * -2
```

la salida es:

```output
3 + 4 = 7
10 / 3 = 3
2 ^ 10 = 1024
Operador desconocido: %
No se puede dividir por cero
6 * -2 = -12
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

interface Operacion {
    int aplicar(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        HashMap<String, Operacion> ops = new HashMap<>();
        ops.put("+", (a, b) -> a + b);
        ops.put("-", (a, b) -> a - b);
        ops.put("*", (a, b) -> a * b);
        ops.put("/", (a, b) -> a / b);
        ops.put("^", (a, b) -> {
            int r = 1;
            for (int i = 0; i < b; i++) {
                r *= a;
            }
            return r;
        });
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            int a = sc.nextInt();
            String op = sc.next();
            int b = sc.nextInt();
            if (!ops.containsKey(op)) {
                System.out.println("Operador desconocido: " + op);
            } else if (op.equals("/") && b == 0) {
                System.out.println("No se puede dividir por cero");
            } else {
                System.out.println(a + " " + op + " " + b + " = " + ops.get(op).aplicar(a, b));
            }
        }
    }
}
```

<!-- explicacion -->
El mapa reemplaza un `switch` por operador: agregar una operación es agregar una línea, y el ciclo de lectura no cambia. Cada lambda es un objeto que implementa `Operacion`, así que se guarda en el mapa como cualquier otro valor. La división entera de Java corta hacia el cero: `-9 / 2` da `-4`, no `-5`.

<!-- pasos -->
1. La interfaz tiene un solo método: recibe dos números y entrega uno.
2. Crea el mapa y guarda una lambda por cada operador.
3. La potencia necesita más de una línea: parte en uno y multiplica tantas veces como diga el exponente.
4. En cada operación, revisa primero si el operador está en el mapa, y después si es una división por cero.
5. Si todo está bien, saca la lambda del mapa y aplícala.

<!-- ojo -->
El segundo número puede ser negativo, y eso no es una resta.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con «2 ^ 0»?
options:
  - "2 ^ 0 = 0"
  - "2 ^ 0 = 1"
  - "Operador desconocido: ^"
answer: 1
explain: Con exponente cero no se multiplica ninguna vez, y queda el 1 del principio.
```
