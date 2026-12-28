---
title: Menú de conversiones
difficulty: facil
minutes: 15
tags:
  - menús
  - interfaces
  - polimorfismo
summary: Un menú de conversiones donde cada opción es un objeto que implementa la misma interfaz.
hints:
  - Cada conversión es una clase que implementa Conversion. La plantilla trae KmAMillas como modelo.
  - text: Guarda las conversiones en un HashMap<Integer, Conversion>, de la opción al objeto. Si get devuelve null, la opción no existe.
    after: 2
  - text: Antes de leer la opción, pregunta con hasNextInt(). Si no es un entero, sácala con next() y muestra el aviso. Con el 0, sal del ciclo con break.
    after: 3
tests:
  - in: |-
      1 10
      2 25
      7
      x
      3 3
      0
      1 5
    out: |
      10.00 km = 6.21 mi
      25.00 °C = 77.00 °F
      Opción inválida: 7
      x no es una opción
      3.00 kg = 6.61 lb
      Hasta luego
  - in: |-
      2 -40
      0
    out: |
      -40.00 °C = -40.00 °F
      Hasta luego
  - in: |-
      3 0.5
      1 42.2
      9
      2 36.6
    hidden: true
    out: |
      0.50 kg = 1.10 lb
      42.20 km = 26.22 mi
      Opción inválida: 9
      36.60 °C = 97.88 °F
---

Escribe un conversor con tres opciones: `1` convierte kilómetros a millas, multiplicando por 0.621371; `2` convierte grados Celsius a Fahrenheit, con °F = °C × 9 / 5 + 32, y `3` convierte kilos a libras, multiplicando por 2.20462. La opción `0` muestra `Hasta luego` y termina.

La plantilla trae la interfaz `Conversion` y la clase `KmAMillas`, que la implementa. Escribe `CelsiusAFahrenheit` y `KilosALibras`, y un `main` que guarde las tres conversiones en un mapa, de la opción al objeto, y las use sin un `switch`.

Lee opciones hasta que se acabe la entrada o llegue el `0`. Después de las opciones 1, 2 y 3 viene el valor a convertir. Muestra los dos valores con dos decimales y sus unidades. Si la opción es otro número, muestra `Opción inválida: ` y el número; si no es un número, muestra el dato y `no es una opción`. No muestres el menú ni mensajes para pedir datos.

Con esta entrada:

```text
1 10
2 25
7
x
3 3
0
1 5
```

la salida es:

```output
10.00 km = 6.21 mi
25.00 °C = 77.00 °F
Opción inválida: 7
x no es una opción
3.00 kg = 6.61 lb
Hasta luego
```

<!-- plantilla -->
```java
import java.util.HashMap;
import java.util.Scanner;

interface Conversion {
    double convertir(double valor);

    String desde();

    String hacia();
}

class KmAMillas implements Conversion {
    public double convertir(double km) {
        return km * 0.621371;
    }

    public String desde() {
        return "km";
    }

    public String hacia() {
        return "mi";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
    }
}
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

interface Conversion {
    double convertir(double valor);

    String desde();

    String hacia();
}

class KmAMillas implements Conversion {
    public double convertir(double km) {
        return km * 0.621371;
    }

    public String desde() {
        return "km";
    }

    public String hacia() {
        return "mi";
    }
}

class CelsiusAFahrenheit implements Conversion {
    public double convertir(double c) {
        return c * 9 / 5 + 32;
    }

    public String desde() {
        return "°C";
    }

    public String hacia() {
        return "°F";
    }
}

class KilosALibras implements Conversion {
    public double convertir(double kg) {
        return kg * 2.20462;
    }

    public String desde() {
        return "kg";
    }

    public String hacia() {
        return "lb";
    }
}

public class Main {
    public static void main(String[] args) {
        HashMap<Integer, Conversion> menu = new HashMap<>();
        menu.put(1, new KmAMillas());
        menu.put(2, new CelsiusAFahrenheit());
        menu.put(3, new KilosALibras());
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            if (!sc.hasNextInt()) {
                System.out.println(sc.next() + " no es una opción");
                continue;
            }
            int opcion = sc.nextInt();
            if (opcion == 0) {
                System.out.println("Hasta luego");
                break;
            }
            Conversion c = menu.get(opcion);
            if (c == null) {
                System.out.println("Opción inválida: " + opcion);
            } else {
                double valor = sc.nextDouble();
                System.out.printf("%.2f %s = %.2f %s%n", valor, c.desde(), c.convertir(valor), c.hacia());
            }
        }
    }
}
```

<!-- explicacion -->
El `main` no sabe qué conversión está usando: le pide a cualquier `Conversion` que convierta y diga sus unidades, y cada clase responde a su manera. Eso es polimorfismo. Agregar una cuarta opción es escribir una clase nueva y una línea `menu.put`, sin tocar el ciclo. Revisar con `hasNextInt()` antes de leer evita la excepción, y el `break` sale del `while` en cuanto llega el `0`, por eso el `1 5` del final nunca se procesa.

<!-- pasos -->
1. Escribe las otras dos conversiones como la que viene hecha: calculan y dicen sus dos unidades.
2. Guarda cada conversión en un mapa, con el número de su opción.
3. Mientras quede entrada, mira si lo que viene es un número. Si no lo es, sácalo y avisa.
4. Con el 0, despídete y termina.
5. Busca la opción en el mapa. Si no está, es inválida. Si está, lee el valor y muéstralo convertido.

<!-- ojo -->
Después de una opción inválida no viene ningún valor.

<!-- pregunta -->
```quiz
question: Llega «2 0» y nada más. ¿Qué se muestra?
options:
  - Hasta luego
  - "0.00 °C = 32.00 °F"
  - Nada
answer: 1
explain: El 0 es el valor de la opción 2, y no la opción de salir.
```
