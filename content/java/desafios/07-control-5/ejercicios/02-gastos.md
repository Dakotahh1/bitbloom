---
title: Resumen de gastos
difficulty: media
minutes: 15
tags:
  - CSV
  - excepciones
  - mapas
summary: Suma los gastos por categoría, salta las líneas dañadas y escribe un resumen.
tests:
  - files:
      gastos.csv: |
        fecha,categoria,monto
        2026-11-02,comida,8500
        2026-11-03,transporte,1500
        2026-11-03,comida,12300
        2026-11-05,ocio,abc
        2026-11-06,transporte,-700
        2026-11-07,ocio,15000
        2026-11-08,comida
        2026-11-09,salud,23990
    expectedFiles:
      resumen.txt: |
        salud $23990
        comida $20800
        ocio $15000
        transporte $1500
    out: |
      Línea 5 inválida
      Línea 6 inválida
      Línea 8 inválida
      Total: $61290
      Mayor gasto: salud
  - files:
      gastos.csv: |
        fecha,categoria,monto
        2026-12-01,libros,9990
    expectedFiles:
      resumen.txt: |
        libros $9990
    out: |
      Total: $9990
      Mayor gasto: libros
  - files:
      gastos.csv: |
        fecha,categoria,monto
        2026-10-01,ocio,5000
        2026-10-02,comida,3000
        2026-10-03,comida,2000
        2026-10-04,arriendo,x
        2026-10-05,arriendo,0
    expectedFiles:
      resumen.txt: |
        comida $5000
        ocio $5000
    hidden: true
    out: |
      Línea 5 inválida
      Línea 6 inválida
      Total: $10000
      Mayor gasto: comida
---

El archivo `gastos.csv` tiene un encabezado y un gasto por línea, con la fecha, la categoría y el monto. Una línea es válida si tiene los tres campos y el monto es un entero positivo. Por cada línea inválida, muestra `Línea N inválida`, contando las líneas del archivo desde 1, con el encabezado incluido.

Escribe `resumen.txt` con el total de cada categoría, de la que más gastó a la que menos; si dos categorías gastaron lo mismo, en orden alfabético. Al final, muestra el total de todos los gastos válidos y la categoría con el mayor gasto.

Con este archivo:

```csv file=gastos.csv
fecha,categoria,monto
2026-11-02,comida,8500
2026-11-03,transporte,1500
2026-11-03,comida,12300
2026-11-05,ocio,abc
2026-11-06,transporte,-700
2026-11-07,ocio,15000
2026-11-08,comida
2026-11-09,salud,23990
```

la salida es:

```output
Línea 5 inválida
Línea 6 inválida
Línea 8 inválida
Total: $61290
Mayor gasto: salud
```

y `resumen.txt` queda así:

```text
salud $23990
comida $20800
ocio $15000
transporte $1500
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> totales = new HashMap<>();
        try (Scanner archivo = new Scanner(new File("gastos.csv"))) {
            archivo.nextLine();
            int numero = 1;
            while (archivo.hasNextLine()) {
                String[] c = archivo.nextLine().split(",");
                numero++;
                int monto;
                try {
                    if (c.length != 3) {
                        throw new NumberFormatException();
                    }
                    monto = Integer.parseInt(c[2]);
                } catch (NumberFormatException e) {
                    monto = 0;
                }
                if (monto <= 0) {
                    System.out.println("Línea " + numero + " inválida");
                    continue;
                }
                totales.put(c[1], totales.getOrDefault(c[1], 0) + monto);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe gastos.csv");
            return;
        }
        ArrayList<String> categorias = new ArrayList<>(totales.keySet());
        categorias.sort((a, b) -> totales.get(a).equals(totales.get(b)) ? a.compareTo(b) : totales.get(b) - totales.get(a));
        int total = 0;
        try (PrintWriter resumen = new PrintWriter("resumen.txt")) {
            for (String cat : categorias) {
                resumen.println(cat + " $" + totales.get(cat));
                total += totales.get(cat);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir resumen.txt");
            return;
        }
        System.out.println("Total: $" + total);
        if (!categorias.isEmpty()) {
            System.out.println("Mayor gasto: " + categorias.get(0));
        }
    }
}
```

<!-- explicacion -->
Las tres formas de que una línea falle, sin los tres campos, con un monto que no es número o con un monto que no es positivo, terminan en el mismo `if`: el `catch` deja el monto en 0, que tampoco es válido. El comparador ordena por total de mayor a menor y desempata por nombre, así que la categoría con el mayor gasto queda primera. Como el orden se decide al ordenar, aquí basta un `HashMap`.
