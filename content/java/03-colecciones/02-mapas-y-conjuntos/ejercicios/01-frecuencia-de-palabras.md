---
title: Frecuencia de palabras
difficulty: facil
minutes: 8
tags:
  - TreeMap
  - contar
summary: Cuenta cuántas veces aparece cada palabra de un texto.
hints:
  - Pasa cada palabra a minúsculas antes de contarla, para que Hola y hola sean la misma.
  - text: conteo.put(p, conteo.getOrDefault(p, 0) + 1); cuenta en una línea, y un TreeMap deja las palabras en orden alfabético.
    after: 2
tests:
  - in: el gato y el perro y El raton
    out: |
      el: 3
      gato: 1
      perro: 1
      raton: 1
      y: 2
  - in: Hola
    out: |
      hola: 1
  - in: b a c A B a
    hidden: true
    out: |
      a: 3
      b: 2
      c: 1
---

Lee palabras hasta que se acabe la entrada y muestra cuántas veces aparece cada una, en orden alfabético. No distingas mayúsculas de minúsculas: muestra cada palabra en minúsculas.

Con la entrada `el gato y el perro y El raton`, la salida es:

```output
el: 3
gato: 1
perro: 1
raton: 1
y: 2
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<String, Integer> conteo = new TreeMap<>();
        while (sc.hasNext()) {
            String p = sc.next().toLowerCase();
            conteo.put(p, conteo.getOrDefault(p, 0) + 1);
        }
        for (String p : conteo.keySet()) {
            System.out.println(p + ": " + conteo.get(p));
        }
    }
}
```

<!-- explicacion -->
Con un `HashMap` el conteo sería el mismo, pero las palabras saldrían en un orden cualquiera. `TreeMap` las ordena mientras las guarda, así que basta con recorrer sus claves.
