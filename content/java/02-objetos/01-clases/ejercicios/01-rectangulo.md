---
title: La clase Rectángulo
difficulty: facil
minutes: 6
tags:
  - clases
  - métodos
summary: Completa una clase con dos atributos y dos métodos.
hints:
  - La clase necesita dos atributos int, ancho y alto, sin static.
  - text: 'Los métodos usan los atributos del objeto directamente: int area() { return ancho * alto; }'
    after: 2
tests:
  - in: 3 4
    out: |
      Área: 12
      Perímetro: 14
  - in: 10 1
    out: |
      Área: 10
      Perímetro: 22
  - in: 7 7
    hidden: true
    out: |
      Área: 49
      Perímetro: 28
---

Es el cálculo del primer tema, ahora dentro de una clase. El `main` ya está escrito: completa la clase `Rectangulo` con los atributos `int ancho` y `int alto`, y los métodos `int area()` e `int perimetro()`.

Con la entrada `3 4`, la salida es:

```output
Área: 12
Perímetro: 14
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Rectangulo {
    // Escribe aquí los atributos ancho y alto, y los métodos area y perimetro.
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Rectangulo r = new Rectangulo();
        r.ancho = sc.nextInt();
        r.alto = sc.nextInt();
        System.out.println("Área: " + r.area());
        System.out.println("Perímetro: " + r.perimetro());
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Rectangulo {
    int ancho;
    int alto;

    int area() {
        return ancho * alto;
    }

    int perimetro() {
        return 2 * ancho + 2 * alto;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Rectangulo r = new Rectangulo();
        r.ancho = sc.nextInt();
        r.alto = sc.nextInt();
        System.out.println("Área: " + r.area());
        System.out.println("Perímetro: " + r.perimetro());
    }
}
```

<!-- explicacion -->
Los métodos no reciben parámetros porque trabajan con el ancho y el alto del objeto que los llama: `r.area()` usa los de `r`. Si los métodos llevaran `static`, no compilaría, porque un método `static` no pertenece a ningún objeto y no tiene un ancho que usar.

<!-- pasos -->
1. Declara en la clase los dos atributos enteros.
2. Para el área, multiplica los dos atributos y entrega el resultado.
3. Para el perímetro, suma los cuatro lados.

<!-- ojo -->
Los métodos no reciben nada: usan el ancho y el alto del propio objeto.
