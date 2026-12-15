---
title: Cifrado César
difficulty: dificil
minutes: 15
tags:
  - char
  - StringBuilder
  - nextLine
summary: Cifra un texto corriendo cada letra unas posiciones en el alfabeto.
hints:
  - Después de leer k con nextInt, llama una vez a nextLine para saltar el resto de la línea antes de leer el texto.
  - text: Para una minúscula c, su posición en el alfabeto es c - 'a'. La nueva es (c - 'a' + k) % 26, y el carácter es (char) ('a' + nueva).
    after: 2
  - text: Haz lo mismo con 'A' para las mayúsculas, y agrega cualquier otro carácter tal cual.
    after: 3
tests:
  - in: |-
      3
      Hola, Mundo
    out: |
      Krod, Pxqgr
  - in: |-
      1
      zZ
    out: |
      aA
  - in: |-
      25
      abc xyz
    hidden: true
    out: |
      zab wxy
  - in: |-
      0
      Igual.
    hidden: true
    out: |
      Igual.
---

El cifrado César reemplaza cada letra por la que está `k` posiciones más adelante en el alfabeto, y al pasar de la `z` vuelve a la `a`. Lee `k`, entre 0 y 25, en la primera línea y un texto en la segunda. Muestra el texto cifrado: solo cambian las letras de la `a` a la `z`, mayúsculas o minúsculas, sin `ñ` ni tildes. Todo lo demás queda igual.

Con esta entrada:

```text
3
Hola, Mundo
```

la salida es:

```output
Krod, Pxqgr
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static char correr(char c, int k) {
        if (c >= 'a' && c <= 'z') {
            return (char) ('a' + (c - 'a' + k) % 26);
        }
        if (c >= 'A' && c <= 'Z') {
            return (char) ('A' + (c - 'A' + k) % 26);
        }
        return c;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        sc.nextLine();
        String texto = sc.nextLine();
        StringBuilder cifrado = new StringBuilder();
        for (int i = 0; i < texto.length(); i++) {
            cifrado.append(correr(texto.charAt(i), k));
        }
        System.out.println(cifrado);
    }
}
```

<!-- explicacion -->
El `% 26` hace la vuelta: la `z` es la posición 25, y con `k = 1` da 26 % 26, que es 0, la `a`. Sin el `nextLine()` del medio, `texto` quedaría vacío, porque `nextInt` deja el salto de línea sin leer. Para descifrar basta con correr `26 - k` posiciones.
