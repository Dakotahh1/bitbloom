---
title: Palíndromo
difficulty: media
minutes: 10
tags:
  - String
  - StringBuilder
summary: Revisa si una frase se lee igual al derecho y al revés.
hints:
  - Primero arma una versión de la frase sin espacios y en minúsculas.
  - text: 'Con un StringBuilder puedes darla vuelta: new StringBuilder(limpia).reverse().toString(). Compara con equals.'
    after: 2
tests:
  - in: Anita lava la tina
    out: |
      Es palíndromo
  - in: Bitbloom
    out: |
      No es palíndromo
  - in: reconocer
    hidden: true
    out: |
      Es palíndromo
  - in: A
    hidden: true
    out: |
      Es palíndromo
  - in: ab
    hidden: true
    out: |
      No es palíndromo
---

Lee una frase, sin tildes, y di si es un palíndromo: si se lee igual de izquierda a derecha que de derecha a izquierda, sin contar los espacios ni las mayúsculas. Escribe un método `esPalindromo` que reciba el texto y devuelva un `boolean`.

Con la entrada `Anita lava la tina`, la salida es:

```output
Es palíndromo
```

Con `Bitbloom`:

```output
No es palíndromo
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static boolean esPalindromo(String texto) {
        String limpia = texto.replace(" ", "").toLowerCase();
        String alReves = new StringBuilder(limpia).reverse().toString();
        return limpia.equals(alReves);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String frase = sc.nextLine();
        if (esPalindromo(frase)) {
            System.out.println("Es palíndromo");
        } else {
            System.out.println("No es palíndromo");
        }
    }
}
```

<!-- explicacion -->
`replace(" ", "")` cambia cada espacio por nada, o sea, los quita. Otra forma, sin `StringBuilder`, es comparar con dos posiciones: una que parte al principio y otra al final, acercándose hasta cruzarse.
