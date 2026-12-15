---
title: Resumen de gastos
difficulty: media
minutes: 15
tags:
  - CSV
  - excepciones
  - mapas
  - diagrama de clases
summary: Implementa un gasto que se valida al crearse y un presupuesto que suma por categoría y escribe un resumen.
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

El archivo `gastos.csv` tiene un encabezado y un gasto por línea, con la fecha, la categoría y el monto. Implementa este diagrama:

```text
+--------------------------------------------+     +------------------------------+
| Presupuesto                                |     | Gasto                        |
+--------------------------------------------+     +------------------------------+
| - totales: HashMap<String, Integer>        |     | - categoria: String          |
+--------------------------------------------+     | - monto: int                 |
| + agregar(g: Gasto)                        |     +------------------------------+
| + categoriasOrdenadas(): ArrayList<String> |     | + desdeCsv(l: String): Gasto |
| + escribir(nombre: String)                 |     | + getCategoria(): String     |
| + total(): int                             |     | + getMonto(): int            |
| + mayor(): String                          |     +------------------------------+
| + estaVacio(): boolean                     |
+--------------------------------------------+
```

- El constructor de `Gasto` lanza un `IllegalArgumentException` si el monto no es positivo.
- `Gasto.desdeCsv` es `static`: convierte una línea del archivo en un gasto, y también lanza un `IllegalArgumentException` si la línea no tiene los tres campos o si el monto no es un número entero.
- `Presupuesto.categoriasOrdenadas` entrega las categorías de la que más gastó a la que menos; si dos gastaron lo mismo, en orden alfabético. `mayor` es la primera de esa lista.
- `Presupuesto.escribir` crea el archivo con una línea por categoría, en ese orden, y deja pasar el `FileNotFoundException`.

En el `main`, lee `gastos.csv` y agrega cada gasto válido al presupuesto. Por cada línea inválida, muestra `Línea N inválida`, contando las líneas del archivo desde 1, con el encabezado incluido. Después escribe `resumen.txt` y muestra el total de todos los gastos válidos y la categoría con el mayor gasto.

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

class Gasto {
    private String categoria;
    private int monto;

    public Gasto(String categoria, int monto) {
        if (monto <= 0) {
            throw new IllegalArgumentException("monto no positivo: " + monto);
        }
        this.categoria = categoria;
        this.monto = monto;
    }

    public static Gasto desdeCsv(String linea) {
        String[] c = linea.split(",");
        if (c.length != 3) {
            throw new IllegalArgumentException("faltan campos");
        }
        return new Gasto(c[1], Integer.parseInt(c[2]));
    }

    public String getCategoria() {
        return categoria;
    }

    public int getMonto() {
        return monto;
    }
}

class Presupuesto {
    private HashMap<String, Integer> totales = new HashMap<>();

    public void agregar(Gasto g) {
        String cat = g.getCategoria();
        totales.put(cat, totales.getOrDefault(cat, 0) + g.getMonto());
    }

    public ArrayList<String> categoriasOrdenadas() {
        ArrayList<String> lista = new ArrayList<>(totales.keySet());
        lista.sort((a, b) -> totales.get(a).equals(totales.get(b))
                ? a.compareTo(b)
                : Integer.compare(totales.get(b), totales.get(a)));
        return lista;
    }

    public void escribir(String nombre) throws FileNotFoundException {
        try (PrintWriter resumen = new PrintWriter(nombre)) {
            for (String cat : categoriasOrdenadas()) {
                resumen.println(cat + " $" + totales.get(cat));
            }
        }
    }

    public int total() {
        int suma = 0;
        for (int monto : totales.values()) {
            suma += monto;
        }
        return suma;
    }

    public String mayor() {
        return categoriasOrdenadas().get(0);
    }

    public boolean estaVacio() {
        return totales.isEmpty();
    }
}

public class Main {
    public static void main(String[] args) {
        Presupuesto presupuesto = new Presupuesto();
        try (Scanner archivo = new Scanner(new File("gastos.csv"))) {
            archivo.nextLine();
            int numero = 1;
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                numero++;
                try {
                    presupuesto.agregar(Gasto.desdeCsv(linea));
                } catch (IllegalArgumentException e) {
                    System.out.println("Línea " + numero + " inválida");
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe gastos.csv");
            return;
        }
        try {
            presupuesto.escribir("resumen.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir resumen.txt");
            return;
        }
        System.out.println("Total: $" + presupuesto.total());
        if (!presupuesto.estaVacio()) {
            System.out.println("Mayor gasto: " + presupuesto.mayor());
        }
    }
}
```

<!-- explicacion -->
Las tres formas de que una línea falle terminan en el mismo `catch`: sin los tres campos, `desdeCsv` lanza el `IllegalArgumentException`; con un monto que no es número, `Integer.parseInt` lanza un `NumberFormatException`, que es una subclase de `IllegalArgumentException`; y con un monto que no es positivo, el constructor lo rechaza. Así un `Gasto` inválido nunca llega a existir, y el `Presupuesto` puede sumar sin revisar nada. El comparador ordena por total de mayor a menor y desempata por nombre, por eso basta un `HashMap`.
