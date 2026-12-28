---
title: Reporte de ventas
difficulty: media
minutes: 18
tags:
  - CSV
  - TreeMap
  - diagrama de clases
summary: Implementa dos clases que resumen un CSV de ventas por producto y escriben el resumen en otro CSV.
hints:
  - En leer, salta el encabezado con un nextLine(), corta cada línea con split(",") y crea una Venta con el producto, la cantidad y el precio. Después pásasela a agregar.
  - text: agregar suma las unidades y el total de la venta en los dos TreeMap, con getOrDefault. Así los productos quedan en orden alfabético.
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

El archivo `ventas.csv` tiene una venta por línea, con la fecha, el producto, la cantidad y el precio unitario, y un encabezado. Implementa este diagrama:

```uml
class Resumen
  - unidades: TreeMap<String, Integer>
  - dinero: TreeMap<String, Integer>
  + leer(nombre: String)
  + agregar(v: Venta)
  + escribir(nombre: String)
  + productos(): int
  + totalVendido(): int
  + masVendido(): String
  + dineroDe(producto: String): int

class Venta
  - producto: String
  - cantidad: int
  - precio: int
  + getProducto(): String
  + getCantidad(): int
  + total(): int

Resumen ..> Venta
```

- `Venta.total()` es la cantidad por el precio.
- `Resumen.leer` convierte cada línea del archivo en una `Venta` y se la pasa a `agregar`, que acumula sus unidades y su dinero.
- `Resumen.escribir` crea el archivo del reporte, con su propio encabezado y una línea por producto, en orden alfabético.
- `masVendido` entrega el producto que más dinero juntó; si hay empate, el primero en orden alfabético.

`leer` y `escribir` dejan pasar el `FileNotFoundException`. En el `main`, lee `ventas.csv`, escribe `reporte.csv` y muestra cuántos productos distintos hay, el total vendido y el más vendido. Si no existe `ventas.csv`, muestra `No existe ventas.csv`.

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

class Venta {
    private String producto;
    private int cantidad;
    private int precio;

    public Venta(String producto, int cantidad, int precio) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precio = precio;
    }

    public String getProducto() {
        return producto;
    }

    public int getCantidad() {
        return cantidad;
    }

    public int total() {
        return cantidad * precio;
    }
}

class Resumen {
    private TreeMap<String, Integer> unidades = new TreeMap<>();
    private TreeMap<String, Integer> dinero = new TreeMap<>();

    public void leer(String nombre) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File(nombre))) {
            archivo.nextLine();
            while (archivo.hasNextLine()) {
                String[] c = archivo.nextLine().split(",");
                agregar(new Venta(c[1], Integer.parseInt(c[2]), Integer.parseInt(c[3])));
            }
        }
    }

    public void agregar(Venta v) {
        String p = v.getProducto();
        unidades.put(p, unidades.getOrDefault(p, 0) + v.getCantidad());
        dinero.put(p, dinero.getOrDefault(p, 0) + v.total());
    }

    public void escribir(String nombre) throws FileNotFoundException {
        try (PrintWriter reporte = new PrintWriter(nombre)) {
            reporte.println("producto,unidades,total");
            for (String p : dinero.keySet()) {
                reporte.println(p + "," + unidades.get(p) + "," + dinero.get(p));
            }
        }
    }

    public int productos() {
        return dinero.size();
    }

    public int totalVendido() {
        int total = 0;
        for (int monto : dinero.values()) {
            total += monto;
        }
        return total;
    }

    public String masVendido() {
        String mejor = "";
        for (String p : dinero.keySet()) {
            if (mejor.isEmpty() || dinero.get(p) > dinero.get(mejor)) {
                mejor = p;
            }
        }
        return mejor;
    }

    public int dineroDe(String producto) {
        return dinero.get(producto);
    }
}

public class Main {
    public static void main(String[] args) {
        Resumen resumen = new Resumen();
        try {
            resumen.leer("ventas.csv");
        } catch (FileNotFoundException e) {
            System.out.println("No existe ventas.csv");
            return;
        }
        try {
            resumen.escribir("reporte.csv");
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir reporte.csv");
            return;
        }
        String mejor = resumen.masVendido();
        System.out.println("Productos: " + resumen.productos());
        System.out.println("Total vendido: $" + resumen.totalVendido());
        System.out.println("Más vendido: " + mejor + " ($" + resumen.dineroDe(mejor) + ")");
    }
}
```

<!-- explicacion -->
Cada clase hace una parte: `Venta` sabe calcular su total, y `Resumen` acumula, escribe y responde preguntas. `agregar` es público aunque `leer` lo use por dentro: así el resumen también sirve para ventas que no vienen de un archivo. Los dos `try` del `main` son separados porque los dos métodos lanzan la misma excepción, y cada uno necesita su propio mensaje. El `return` dentro de cada `catch` termina el programa para no seguir con datos a medias.

<!-- pasos -->
1. La venta guarda sus tres datos y calcula su total.
2. El resumen usa dos mapas ordenados por producto: uno de unidades y otro de dinero.
3. Al leer, salta el encabezado, corta cada línea por las comas y crea la venta.
4. Agregar suma en los dos mapas, partiendo de cero si el producto es nuevo.
5. Escribir crea el archivo con su encabezado y una línea por producto.
6. El más vendido se busca en el mapa de dinero.

<!-- ojo -->
La primera columna es la fecha, y no se usa.

<!-- pregunta -->
```quiz
question: Se venden 20 panes a $100 y un queso a $5000. ¿Cuál es el más vendido?
options:
  - pan
  - queso
  - Hay empate
answer: 1
explain: "Gana el que junta más dinero: el pan suma $2000."
```
