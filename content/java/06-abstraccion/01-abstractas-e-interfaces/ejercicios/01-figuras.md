---
title: Figuras
difficulty: facil
minutes: 10
tags:
  - abstract
  - sobrescritura
summary: Completa tres figuras que heredan de una clase abstracta.
hints:
  - Cada figura extiende Figura, llama a super con su nombre e implementa area() y perimetro().
  - text: 'Para el triángulo usa la fórmula de Herón: con s = (a + b + c) / 2, el área es la raíz de s(s - a)(s - b)(s - c).'
    after: 2
tests:
  - in: |-
      circulo 1
      rectangulo 3 4
      triangulo 3 4 5
    out: |
      Círculo: área 3.14, perímetro 6.28
      Rectángulo: área 12.00, perímetro 14.00
      Triángulo: área 6.00, perímetro 12.00
  - in: circulo 2.5
    out: |
      Círculo: área 19.63, perímetro 15.71
  - in: |-
      triangulo 2 2 2
      rectangulo 2.5 4
    hidden: true
    out: |
      Triángulo: área 1.73, perímetro 6.00
      Rectángulo: área 10.00, perímetro 13.00
---

`Figura` y el `main` ya están escritos. Completa `Circulo`, `Rectangulo` y `Triangulo`; el triángulo se crea con el largo de sus tres lados.

Con esta entrada:

```text
circulo 1
rectangulo 3 4
triangulo 3 4 5
```

la salida es:

```output
Círculo: área 3.14, perímetro 6.28
Rectángulo: área 12.00, perímetro 14.00
Triángulo: área 6.00, perímetro 12.00
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

abstract class Figura {
    private String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    public abstract double area();

    public abstract double perimetro();

    @Override
    public String toString() {
        return String.format("%s: área %.2f, perímetro %.2f", nombre, area(), perimetro());
    }
}

class Circulo {

}

class Rectangulo {

}

class Triangulo {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Figura> figuras = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("circulo")) {
                figuras.add(new Circulo(sc.nextDouble()));
            } else if (tipo.equals("rectangulo")) {
                figuras.add(new Rectangulo(sc.nextDouble(), sc.nextDouble()));
            } else {
                figuras.add(new Triangulo(sc.nextDouble(), sc.nextDouble(), sc.nextDouble()));
            }
        }
        for (Figura f : figuras) {
            System.out.println(f);
        }
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

abstract class Figura {
    private String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    public abstract double area();

    public abstract double perimetro();

    @Override
    public String toString() {
        return String.format("%s: área %.2f, perímetro %.2f", nombre, area(), perimetro());
    }
}

class Circulo extends Figura {
    private double radio;

    public Circulo(double radio) {
        super("Círculo");
        this.radio = radio;
    }

    @Override
    public double area() {
        return Math.PI * radio * radio;
    }

    @Override
    public double perimetro() {
        return 2 * Math.PI * radio;
    }
}

class Rectangulo extends Figura {
    private double ancho;
    private double alto;

    public Rectangulo(double ancho, double alto) {
        super("Rectángulo");
        this.ancho = ancho;
        this.alto = alto;
    }

    @Override
    public double area() {
        return ancho * alto;
    }

    @Override
    public double perimetro() {
        return 2 * (ancho + alto);
    }
}

class Triangulo extends Figura {
    private double a;
    private double b;
    private double c;

    public Triangulo(double a, double b, double c) {
        super("Triángulo");
        this.a = a;
        this.b = b;
        this.c = c;
    }

    @Override
    public double area() {
        double s = perimetro() / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    @Override
    public double perimetro() {
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Figura> figuras = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("circulo")) {
                figuras.add(new Circulo(sc.nextDouble()));
            } else if (tipo.equals("rectangulo")) {
                figuras.add(new Rectangulo(sc.nextDouble(), sc.nextDouble()));
            } else {
                figuras.add(new Triangulo(sc.nextDouble(), sc.nextDouble(), sc.nextDouble()));
            }
        }
        for (Figura f : figuras) {
            System.out.println(f);
        }
    }
}
```

<!-- explicacion -->
El `toString` de `Figura` llama a `area()` y `perimetro()`, que no existen en `Figura`, y aun así funciona: cuando se ejecuta, el objeto siempre es una figura concreta que sí los tiene. El área del triángulo reutiliza su `perimetro()` para calcular el semiperímetro.

<!-- pasos -->
1. Cada una es una figura: dilo en la primera línea y pásale su nombre a la superclase.
2. Guarda lo que llega en el constructor: el radio, los dos lados o los tres.
3. Escribe el área y el perímetro de cada una. El texto ya está hecho.
4. Del triángulo conoces los tres lados: con la fórmula de Herón, su área sale de ellos y de la mitad del perímetro.

<!-- ojo -->
Los nombres van con tilde, porque se muestran tal como los escribas.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con «rectangulo 2 5»?
options:
  - "Rectángulo: área 7.00, perímetro 10.00"
  - "Rectángulo: área 10.00, perímetro 14.00"
  - "Rectángulo: área 10.00, perímetro 7.00"
answer: 1
explain: "El perímetro es el borde completo: 2 + 5 + 2 + 5."
```
