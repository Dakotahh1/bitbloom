---
title: Registro de temperaturas
difficulty: facil
minutes: 10
tags:
  - ArrayList<Double>
  - autoboxing
summary: Completa un registro que guarda temperaturas en una lista y calcula sus estadísticas.
hints:
  - 'Una lista no guarda double, sino Double. Java convierte solo en los dos sentidos, así que temperaturas.add(t) y for (double t : temperaturas) funcionan.'
  - text: Para la máxima y la mínima, parte con temperaturas.get(0) y compara con las demás.
    after: 2
tests:
  - in: |-
      25
      18.5 22.0 28.5 15.0 26.1 20.3 19.4
    out: |
      Días: 7
      Promedio: 21.4
      Máxima: 28.5
      Mínima: 15.0
      Sobre 25.0: 2
  - in: '30'
    out: |
      Sin datos
  - in: |-
      0
      -2.5 -1.0 3.0
    hidden: true
    out: |
      Días: 3
      Promedio: -0.2
      Máxima: 3.0
      Mínima: -2.5
      Sobre 0.0: 1
  - in: |-
      20
      20.0
    hidden: true
    out: |
      Días: 1
      Promedio: 20.0
      Máxima: 20.0
      Mínima: 20.0
      Sobre 20.0: 0
---

El `main` ya está escrito. Completa la clase `Registro`, que guarda temperaturas en un `ArrayList<Double>` privado, con los métodos `agregar`, `cantidad`, `promedio`, `maxima`, `minima` y `diasSobre(limite)`, que cuenta las temperaturas mayores que el límite.

El `main` lee un límite y después temperaturas hasta que se acabe la entrada, y muestra el resumen con un decimal, o `Sin datos` si no llegó ninguna temperatura.

Con esta entrada:

```text
25
18.5 22.0 28.5 15.0 26.1 20.3 19.4
```

la salida es:

```output
Días: 7
Promedio: 21.4
Máxima: 28.5
Mínima: 15.0
Sobre 25.0: 2
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Registro {
    private ArrayList<Double> temperaturas = new ArrayList<>();

    public void agregar(double t) {
    }

    public int cantidad() {
        return 0;
    }

    public double promedio() {
        return 0;
    }

    public double maxima() {
        return 0;
    }

    public double minima() {
        return 0;
    }

    public int diasSobre(double limite) {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double limite = sc.nextDouble();
        Registro registro = new Registro();
        while (sc.hasNextDouble()) {
            registro.agregar(sc.nextDouble());
        }
        if (registro.cantidad() == 0) {
            System.out.println("Sin datos");
        } else {
            System.out.println("Días: " + registro.cantidad());
            System.out.printf("Promedio: %.1f%n", registro.promedio());
            System.out.printf("Máxima: %.1f%n", registro.maxima());
            System.out.printf("Mínima: %.1f%n", registro.minima());
            System.out.printf("Sobre %.1f: %d%n", limite, registro.diasSobre(limite));
        }
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Registro {
    private ArrayList<Double> temperaturas = new ArrayList<>();

    public void agregar(double t) {
        temperaturas.add(t);
    }

    public int cantidad() {
        return temperaturas.size();
    }

    public double promedio() {
        double suma = 0;
        for (double t : temperaturas) {
            suma += t;
        }
        return suma / temperaturas.size();
    }

    public double maxima() {
        double max = temperaturas.get(0);
        for (double t : temperaturas) {
            if (t > max) {
                max = t;
            }
        }
        return max;
    }

    public double minima() {
        double min = temperaturas.get(0);
        for (double t : temperaturas) {
            if (t < min) {
                min = t;
            }
        }
        return min;
    }

    public int diasSobre(double limite) {
        int dias = 0;
        for (double t : temperaturas) {
            if (t > limite) {
                dias++;
            }
        }
        return dias;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double limite = sc.nextDouble();
        Registro registro = new Registro();
        while (sc.hasNextDouble()) {
            registro.agregar(sc.nextDouble());
        }
        if (registro.cantidad() == 0) {
            System.out.println("Sin datos");
        } else {
            System.out.println("Días: " + registro.cantidad());
            System.out.printf("Promedio: %.1f%n", registro.promedio());
            System.out.printf("Máxima: %.1f%n", registro.maxima());
            System.out.printf("Mínima: %.1f%n", registro.minima());
            System.out.printf("Sobre %.1f: %d%n", limite, registro.diasSobre(limite));
        }
    }
}
```

<!-- explicacion -->
`ArrayList<double>` no compila: las colecciones guardan objetos, así que se usa `Double`, la clase que envuelve un `double`. Java hace la conversión solo al agregar y al recorrer; se llama autoboxing. Como el `main` revisa `cantidad()` antes de pedir el resto, `maxima` y `minima` pueden usar `get(0)` sin miedo a una lista vacía. La clase no muestra nada: entrega números, y el `main` decide cómo escribirlos.

<!-- pasos -->
1. Agregar y contar se los pides a la lista.
2. Para el promedio, suma todas y divide por cuántas hay.
3. Para la máxima, parte con la primera y cámbiala cuando aparezca una mayor. La mínima es igual, pero al revés.
4. Para los días sobre el límite, cuenta las que lo superan.

<!-- ojo -->
La máxima no puede partir en cero: todas podrían ser temperaturas bajo cero.

<!-- pregunta -->
```quiz
question: El límite es 25 y llegan 25.0, 26.1 y 28.5. ¿Cuántos días hay sobre el límite?
options:
  - "3"
  - "2"
  - "1"
answer: 1
explain: "25.0 es igual al límite, no mayor."
```
