---
title: Iniciales
difficulty: media
minutes: 8
tags:
  - String
  - charAt
summary: Muestra las iniciales de un nombre y un apellido.
hints:
  - Lee el nombre y el apellido con dos llamadas a next(). La inicial es charAt(0).
  - text: 'Pasa cada palabra a mayúsculas antes de tomar su inicial, y une todo empezando por un carácter y un texto: nombre.toUpperCase().charAt(0) + "."'
    after: 2
tests:
  - in: ana perez
    out: |
      A.P.
  - in: Diego Soto
    out: |
      D.S.
  - in: mARIA nuñez
    hidden: true
    out: |
      M.N.
---

Lee un nombre y un apellido, separados por un espacio, y muestra sus iniciales en mayúsculas, cada una seguida de un punto. Puede que vengan escritos en minúsculas o mezclados.

Con la entrada `ana perez`, la salida es:

```output
A.P.
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String nombre = sc.next();
        String apellido = sc.next();
        System.out.println(nombre.toUpperCase().charAt(0) + "." + apellido.toUpperCase().charAt(0) + ".");
    }
}
```

<!-- explicacion -->
`charAt` entrega un `char`, y un `char` sumado a otro `char` da un número: `'A' + '.'` es 95. Aquí no pasa porque después del primer `char` viene `"."`, que es un texto, y desde ese momento todo se une como texto.
