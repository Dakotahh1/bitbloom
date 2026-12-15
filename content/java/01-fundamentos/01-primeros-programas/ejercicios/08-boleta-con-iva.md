---
title: Boleta con IVA
difficulty: dificil
minutes: 12
tags:
  - nextLine
  - Math.round
summary: Calcula el neto, el IVA y el total de una compra.
hints:
  - El producto puede tener espacios, así que léelo con nextLine antes que los números.
  - text: El IVA es el 19 % del neto, redondeado al peso más cercano con Math.round(neto * 0.19), que entrega un long.
    after: 2
tests:
  - in: |-
      Cuaderno
      3 1990
    out: |
      Producto: Cuaderno
      Neto: $5970
      IVA: $1134
      Total: $7104
  - in: |-
      Lápiz pasta
      10 350
    out: |
      Producto: Lápiz pasta
      Neto: $3500
      IVA: $665
      Total: $4165
  - in: |-
      Mochila
      1 24990
    hidden: true
    out: |
      Producto: Mochila
      Neto: $24990
      IVA: $4748
      Total: $29738
---

Lee el nombre de un producto en la primera línea, y en la segunda la cantidad y el precio unitario, dos enteros. Muestra el neto (cantidad por precio), el IVA, que es el 19 % del neto redondeado al peso más cercano, y el total.

Con esta entrada:

```text
Cuaderno
3 1990
```

la salida es:

```output
Producto: Cuaderno
Neto: $5970
IVA: $1134
Total: $7104
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String producto = sc.nextLine();
        int cantidad = sc.nextInt();
        int precio = sc.nextInt();
        int neto = cantidad * precio;
        long iva = Math.round(neto * 0.19);
        System.out.println("Producto: " + producto);
        System.out.println("Neto: $" + neto);
        System.out.println("IVA: $" + iva);
        System.out.println("Total: $" + (neto + iva));
    }
}
```

<!-- explicacion -->
El nombre se lee primero, así que no aparece la trampa de `nextLine` después de `nextInt`. `Math.round` entrega un `long`; por eso `iva` es `long`, y `neto + iva` también lo es. Si quisieras guardarlo en un `int`, tendrías que convertirlo: `(int) Math.round(...)`.
