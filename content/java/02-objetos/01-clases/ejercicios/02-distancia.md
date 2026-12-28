---
title: Distancia entre puntos
difficulty: facil
minutes: 8
tags:
  - constructores
  - objetos como parámetros
summary: Calcula la distancia entre dos puntos con un método de la clase.
hints:
  - El constructor recibe x e y y los guarda con this.x = x; this.y = y;
  - text: La distancia es la raíz de dx² + dy², con dx = otro.x - x y dy = otro.y - y. Usa Math.sqrt.
    after: 2
tests:
  - in: 0 0 3 4
    out: |
      Distancia: 5.00
  - in: 1 1 1 1
    out: |
      Distancia: 0.00
  - in: -2 3 4 -5
    out: |
      Distancia: 10.00
  - in: 1.5 2 4 -1
    hidden: true
    out: |
      Distancia: 3.91
  - in: 0 0 1 1
    hidden: true
    out: |
      Distancia: 1.41
---

Escribe una clase `Punto` con atributos `double x` y `double y`, un constructor que los reciba y un método `double distancia(Punto otro)` que entregue la distancia hasta otro punto. En `main`, lee las coordenadas de dos puntos y muestra la distancia entre ellos con dos decimales.

Con la entrada `0 0 3 4`, la salida es:

```output
Distancia: 5.00
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Punto {
    // Atributos, constructor y el método distancia.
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

class Punto {
    double x;
    double y;

    Punto(double x, double y) {
        this.x = x;
        this.y = y;
    }

    double distancia(Punto otro) {
        double dx = otro.x - x;
        double dy = otro.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Punto a = new Punto(sc.nextDouble(), sc.nextDouble());
        Punto b = new Punto(sc.nextDouble(), sc.nextDouble());
        System.out.printf("Distancia: %.2f%n", a.distancia(b));
    }
}
```

<!-- explicacion -->
Dentro de `distancia` hay dos puntos a la mano: el propio, cuyos atributos se escriben solos (`x`), y el que llega como parámetro (`otro.x`). Los argumentos de un método se evalúan de izquierda a derecha, así que `new Punto(sc.nextDouble(), sc.nextDouble())` lee primero la x y después la y.

<!-- pasos -->
1. Guarda las dos coordenadas en el constructor.
2. En el método, calcula la diferencia en cada eje entre el otro punto y el tuyo.
3. Suma los cuadrados de las dos diferencias y saca la raíz.
4. En el principal, crea los dos puntos con lo que lees y pídele la distancia a uno de ellos.

<!-- ojo -->
El método recibe un solo punto. El otro es el objeto al que se lo pides.

<!-- pregunta -->
```quiz
question: ¿Qué distancia hay entre (1, 2) y (4, 6)?
options:
  - "7"
  - "5"
  - "25"
answer: 1
explain: Las diferencias son 3 y 4. La raíz de 9 + 16 es 5.
```
