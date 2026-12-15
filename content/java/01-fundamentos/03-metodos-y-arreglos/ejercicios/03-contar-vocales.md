---
title: Contar vocales
difficulty: facil
minutes: 6
tags:
  - String
  - métodos
summary: Cuenta las vocales de un texto.
hints:
  - Recorre el texto con charAt y cuenta los caracteres que son vocales.
  - text: Un método static boolean esVocal(char c) que pase c a minúscula con Character.toLowerCase y lo compare con las cinco vocales deja el ciclo más limpio.
    after: 2
tests:
  - in: Hola Mundo
    out: |
      Vocales: 4
  - in: Programacion Avanzada
    out: |
      Vocales: 9
  - in: xyz
    hidden: true
    out: |
      Vocales: 0
  - in: AEIOU aeiou
    hidden: true
    out: |
      Vocales: 10
---

Lee una línea de texto, sin tildes, y muestra cuántas vocales tiene, contando mayúsculas y minúsculas.

Con la entrada `Hola Mundo`, la salida es:

```output
Vocales: 4
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static boolean esVocal(char c) {
        c = Character.toLowerCase(c);
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String texto = sc.nextLine();
        int vocales = 0;
        for (int i = 0; i < texto.length(); i++) {
            if (esVocal(texto.charAt(i))) {
                vocales++;
            }
        }
        System.out.println("Vocales: " + vocales);
    }
}
```

<!-- explicacion -->
Pasar a minúscula antes de comparar evita escribir diez comparaciones. Otra forma es preguntar `"aeiouAEIOU".indexOf(c) >= 0`: `indexOf` también acepta un `char`.
