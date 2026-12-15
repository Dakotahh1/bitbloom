---
title: Quitar un valor
difficulty: facil
minutes: 8
tags:
  - ArrayList
  - remove
summary: Quita todas las apariciones de un número de una lista.
hints:
  - Recuerda que remove(int) quita una posición. Para quitar un valor, usa remove(Integer.valueOf(x)).
  - text: remove con un objeto devuelve true si quitó algo. Un while que llama a remove hasta que devuelva false quita todas las apariciones.
    after: 2
tests:
  - in: |-
      6
      3 1 4 1 5 1
      1
    out: |
      [3, 4, 5]
      Quitados: 3
  - in: |-
      3
      7 8 9
      2
    out: |
      [7, 8, 9]
      Quitados: 0
  - in: |-
      4
      2 2 2 2
      2
    hidden: true
    out: |
      []
      Quitados: 4
---

Lee un entero `n`, después `n` números enteros y al final un valor `x`. Quita de la lista todas las apariciones de `x` y muestra la lista y cuántos números quitaste.

Con esta entrada:

```text
6
3 1 4 1 5 1
1
```

la salida es:

```output
[3, 4, 5]
Quitados: 3
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ArrayList<Integer> lista = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            lista.add(sc.nextInt());
        }
        int x = sc.nextInt();
        int quitados = 0;
        while (lista.remove(Integer.valueOf(x))) {
            quitados++;
        }
        System.out.println(lista);
        System.out.println("Quitados: " + quitados);
    }
}
```

<!-- explicacion -->
Con `lista.remove(x)` y `x` de tipo `int`, Java quitaría la posición `x`: en el primer ejemplo, la posición 1, y en el segundo, con `x = 2`, quitaría el 9 aunque el 2 no esté en la lista. Es un error que compila y a veces hasta parece funcionar, por eso conviene conocerlo.
