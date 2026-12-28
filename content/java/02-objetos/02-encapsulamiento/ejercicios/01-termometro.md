---
title: Termómetro encapsulado
difficulty: facil
minutes: 8
tags:
  - private
  - getters y setters
summary: Protege una temperatura para que nunca baje del cero absoluto.
hints:
  - El atributo celsius es private. getFahrenheit no necesita su propio atributo, porque se calcula desde celsius.
  - text: setCelsius revisa si el valor es menor que -273.15. Si lo es, devuelve false y no cambia nada.
    after: 2
tests:
  - in: 20 30 -300 -40
    out: |
      20.0 °C = 68.0 °F
      30.0 °C = 86.0 °F
      Temperatura imposible: -300.0
      -40.0 °C = -40.0 °F
  - in: '0'
    out: |
      0.0 °C = 32.0 °F
  - in: 100 -274 -273 37
    hidden: true
    out: |
      100.0 °C = 212.0 °F
      Temperatura imposible: -274.0
      -273.0 °C = -459.4 °F
      37.0 °C = 98.6 °F
---

El `main` ya está escrito. Completa la clase `Termometro` con:

- un atributo privado `celsius` y un constructor que lo reciba;
- `double getCelsius()` y `double getFahrenheit()`, con F = C × 9 / 5 + 32;
- `boolean setCelsius(double c)`, que guarda la temperatura y devuelve `true`, o devuelve `false` sin cambiar nada si es menor que el cero absoluto, -273.15 °C.

Con la entrada `20 30 -300 -40`, la salida es:

```output
20.0 °C = 68.0 °F
30.0 °C = 86.0 °F
Temperatura imposible: -300.0
-40.0 °C = -40.0 °F
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Termometro {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Termometro t = new Termometro(sc.nextDouble());
        System.out.println(t.getCelsius() + " °C = " + t.getFahrenheit() + " °F");
        while (sc.hasNextDouble()) {
            double nueva = sc.nextDouble();
            if (t.setCelsius(nueva)) {
                System.out.println(t.getCelsius() + " °C = " + t.getFahrenheit() + " °F");
            } else {
                System.out.println("Temperatura imposible: " + nueva);
            }
        }
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Termometro {
    private double celsius;

    public Termometro(double celsius) {
        this.celsius = celsius;
    }

    public double getCelsius() {
        return celsius;
    }

    public double getFahrenheit() {
        return celsius * 9 / 5 + 32;
    }

    public boolean setCelsius(double c) {
        if (c < -273.15) {
            return false;
        }
        celsius = c;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Termometro t = new Termometro(sc.nextDouble());
        System.out.println(t.getCelsius() + " °C = " + t.getFahrenheit() + " °F");
        while (sc.hasNextDouble()) {
            double nueva = sc.nextDouble();
            if (t.setCelsius(nueva)) {
                System.out.println(t.getCelsius() + " °C = " + t.getFahrenheit() + " °F");
            } else {
                System.out.println("Temperatura imposible: " + nueva);
            }
        }
    }
}
```

<!-- explicacion -->
`getFahrenheit` es un getter sin atributo detrás: se calcula cada vez desde `celsius`. Si guardaras las dos temperaturas, tendrías que mantenerlas de acuerdo en cada cambio. Quien usa la clase no sabe ni necesita saber cuál de las dos está guardada.

<!-- pasos -->
1. Guarda la temperatura en un atributo privado, que llega por el constructor.
2. Un método la entrega tal cual, y otro la entrega convertida con la fórmula.
3. El que la cambia revisa primero si es posible. Si no lo es, responde que no y termina ahí.
4. Si es posible, la guarda y responde que sí.

<!-- ojo -->
Guarda solo los Celsius. Los Fahrenheit se calculan cuando alguien los pide.

<!-- pregunta -->
```quiz
question: El termómetro marca 30.0 y llega un -300. ¿Qué marca después?
options:
  - "-300.0"
  - "-273.15"
  - "30.0"
answer: 2
explain: El cambio se rechaza y la temperatura queda como estaba.
```
