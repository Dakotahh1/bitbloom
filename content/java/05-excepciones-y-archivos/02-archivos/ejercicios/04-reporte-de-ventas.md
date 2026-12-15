---
title: Reporte de ventas
difficulty: media
minutes: 15
tags:
  - CSV
  - TreeMap
summary: Resume un CSV de ventas por producto y escribe el resumen en otro CSV.
hints:
  - Salta el encabezado con un nextLine() y corta cada línea con split(",").
  - text: Dos TreeMap<String, Integer>, uno para las unidades y otro para el dinero, dejan los productos en orden alfabético.
    after: 2
  - text: Para el más vendido, recorre el mapa del dinero y quédate con el mayor; con >, en un empate queda el primero en orden alfabético.
    after: 3
tests:
  - files:
      ventas.csv: |
        fecha,producto,cantidad,precio
        2026-03-02,pan,12,1200
        2026-03-02,leche,5,990
        2026-03-03,queso,2,4590
        2026-03-03,pan,8,1200
        2026-03-04,leche,7,990
        2026-03-04,cafe,1,6990
    expectedFiles:
      reporte.csv: |
        producto,unidades,total
        cafe,1,6990
        leche,12,11880
        pan,20,24000
        queso,2,9180
    out: |
      Productos: 4
      Total vendido: $52050
      Más vendido: pan ($24000)
  - files:
      ventas.csv: |
        fecha,producto,cantidad,precio
        2026-05-10,te,3,1500
    expectedFiles:
      reporte.csv: |
        producto,unidades,total
        te,3,4500
    out: |
      Productos: 1
      Total vendido: $4500
      Más vendido: te ($4500)
  - files:
      ventas.csv: |
        fecha,producto,cantidad,precio
        2026-01-01,mani,10,500
        2026-01-01,jugo,5,1000
        2026-01-02,agua,2,700
        2026-01-02,mani,1,500
        2026-01-03,jugo,1,500
    expectedFiles:
      reporte.csv: |
        producto,unidades,total
        agua,2,1400
        jugo,6,5500
        mani,11,5500
    hidden: true
    out: |
      Productos: 3
      Total vendido: $12400
      Más vendido: jugo ($5500)
---

El archivo `ventas.csv` tiene una venta por línea, con la fecha, el producto, la cantidad y el precio unitario, y un encabezado. Escribe el archivo `reporte.csv` con las unidades y el dinero de cada producto, en orden alfabético y con su propio encabezado. Después, muestra cuántos productos distintos hay, el total vendido y el producto que más dinero juntó; si hay empate, el primero en orden alfabético.

Con este archivo:

```csv file=ventas.csv
fecha,producto,cantidad,precio
2026-03-02,pan,12,1200
2026-03-02,leche,5,990
2026-03-03,queso,2,4590
2026-03-03,pan,8,1200
2026-03-04,leche,7,990
2026-03-04,cafe,1,6990
```

la salida es:

```output
Productos: 4
Total vendido: $52050
Más vendido: pan ($24000)
```

y `reporte.csv` queda así:

```text
producto,unidades,total
cafe,1,6990
leche,12,11880
pan,20,24000
queso,2,9180
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        TreeMap<String, Integer> unidades = new TreeMap<>();
        TreeMap<String, Integer> dinero = new TreeMap<>();
        try (Scanner archivo = new Scanner(new File("ventas.csv"))) {
            archivo.nextLine();
            while (archivo.hasNextLine()) {
                String[] c = archivo.nextLine().split(",");
                int cantidad = Integer.parseInt(c[2]);
                int precio = Integer.parseInt(c[3]);
                unidades.put(c[1], unidades.getOrDefault(c[1], 0) + cantidad);
                dinero.put(c[1], dinero.getOrDefault(c[1], 0) + cantidad * precio);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe ventas.csv");
            return;
        }
        int total = 0;
        String mejor = "";
        try (PrintWriter reporte = new PrintWriter("reporte.csv")) {
            reporte.println("producto,unidades,total");
            for (String p : dinero.keySet()) {
                reporte.println(p + "," + unidades.get(p) + "," + dinero.get(p));
                total += dinero.get(p);
                if (mejor.isEmpty() || dinero.get(p) > dinero.get(mejor)) {
                    mejor = p;
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir reporte.csv");
            return;
        }
        System.out.println("Productos: " + dinero.size());
        System.out.println("Total vendido: $" + total);
        System.out.println("Más vendido: " + mejor + " ($" + dinero.get(mejor) + ")");
    }
}
```

<!-- explicacion -->
El programa tiene tres etapas separadas: leer y acumular, escribir el reporte y mostrar el resumen. Cada archivo se abre solo mientras se usa, y el `return` dentro de cada `catch` termina el programa si algo falló, para no seguir con datos a medias. El `TreeMap` hace que el reporte salga ordenado sin ordenar nada a mano.
