---
title: Tienda con carro de compras
difficulty: dificil
minutes: 30
tags:
  - capas
  - archivos
  - LinkedHashMap
summary: Un carro de compras que revisa el stock, emite la boleta y actualiza el inventario.
hints:
  - 'Un TreeMap<String, Producto> para el catálogo y un LinkedHashMap<String, Integer> para el carro: código y cantidad, en el orden en que se agregaron.'
  - text: Al agregar, la cantidad que importa es la que ya está en el carro más la nueva. Si supera el stock, se rechaza.
    after: 2
  - text: 'Para la boleta: neto = total * 100 / 119 con división entera, e IVA = total - neto. Al pagar, descuenta el stock y vacía el carro.'
    after: 3
tests:
  - in: |-
      agregar C02 2
      agregar L01 1
      agregar X99 1
      agregar G03 4
      agregar C02 1
      carro
      quitar G03
      quitar G03
      pagar
      carro
    files:
      productos.csv: |
        codigo,nombre,precio,stock
        C02,Cuaderno,1990,3
        L01,Lapiz,350,50
        G03,Goma,290,3
    expectedFiles:
      boleta.txt: |
        BOLETA
        3 x Cuaderno = $5970
        1 x Lapiz = $350
        Neto: $5310
        IVA: $1010
        Total: $6320
      productos.csv: |
        codigo,nombre,precio,stock
        C02,Cuaderno,1990,0
        G03,Goma,290,3
        L01,Lapiz,350,49
    out: |
      Agregado: 2 x Cuaderno
      Agregado: 1 x Lapiz
      Error: no existe el producto X99
      Error: solo quedan 3 de Goma
      Agregado: 1 x Cuaderno
      3 x Cuaderno = $5970
      1 x Lapiz = $350
      Total: $6320
      Error: Goma no está en el carro
      Error: Goma no está en el carro
      Pagado: $6320
      El carro está vacío
  - in: |-
      pagar
      carro
    files:
      productos.csv: |
        codigo,nombre,precio,stock
        A1,Agua,700,10
    out: |
      Error: el carro está vacío
      El carro está vacío
  - in: |-
      agregar A1 10
      agregar A1 1
      quitar B2
      pagar
    files:
      productos.csv: |
        codigo,nombre,precio,stock
        A1,Agua,700,10
        B2,Bebida,1190,0
    expectedFiles:
      boleta.txt: |
        BOLETA
        10 x Agua = $7000
        Neto: $5882
        IVA: $1118
        Total: $7000
      productos.csv: |
        codigo,nombre,precio,stock
        A1,Agua,700,0
        B2,Bebida,1190,0
    hidden: true
    out: |
      Agregado: 10 x Agua
      Error: solo quedan 10 de Agua
      Error: Bebida no está en el carro
      Pagado: $7000
---

El archivo `productos.csv` tiene un encabezado y una línea por producto: código, nombre, precio con IVA incluido y stock. Escribe el sistema de una tienda, con su modelo, su lógica y su interfaz, y lee órdenes hasta que se acabe la entrada:

- `agregar código cantidad`: suma la cantidad al carro y muestra `Agregado: cantidad x nombre`. Se rechaza si el stock no alcanza para lo que ya hay en el carro más lo nuevo, con `solo quedan stock de nombre`.
- `quitar código`: saca el producto entero del carro y muestra `Quitado: ` y el nombre. Se rechaza si no estaba, con `nombre no está en el carro`.
- `carro`: muestra cada producto como `cantidad x nombre = $subtotal`, en el orden en que entraron al carro, y después `Total: $total`; o `El carro está vacío`.
- `pagar`: escribe la boleta en `boleta.txt`, descuenta el stock, vacía el carro y muestra `Pagado: $total`. Se rechaza si el carro está vacío, con `el carro está vacío`.

En `agregar` y `quitar`, un código que no está se rechaza con `no existe el producto código`. Los rechazos se muestran después de `Error: `. La boleta tiene una línea `BOLETA`, cada producto como en `carro`, y las líneas `Neto`, `IVA` y `Total`. El neto es el total por 100 dividido por 119, con división entera, y el IVA es lo que falta para el total. Al terminar, guarda el catálogo en `productos.csv`, con el stock nuevo, en orden de código y con su encabezado.

Con este archivo:

```csv file=productos.csv
codigo,nombre,precio,stock
C02,Cuaderno,1990,3
L01,Lapiz,350,50
G03,Goma,290,3
```

y esta entrada:

```text
agregar C02 2
agregar L01 1
agregar X99 1
agregar G03 4
agregar C02 1
carro
quitar G03
quitar G03
pagar
carro
```

la salida es:

```output
Agregado: 2 x Cuaderno
Agregado: 1 x Lapiz
Error: no existe el producto X99
Error: solo quedan 3 de Goma
Agregado: 1 x Cuaderno
3 x Cuaderno = $5970
1 x Lapiz = $350
Total: $6320
Error: Goma no está en el carro
Error: Goma no está en el carro
Pagado: $6320
El carro está vacío
```

`boleta.txt` queda así:

```text
BOLETA
3 x Cuaderno = $5970
1 x Lapiz = $350
Neto: $5310
IVA: $1010
Total: $6320
```

y `productos.csv` así:

```text
codigo,nombre,precio,stock
C02,Cuaderno,1990,0
G03,Goma,290,3
L01,Lapiz,350,49
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.LinkedHashMap;
import java.util.Scanner;
import java.util.TreeMap;

class TiendaException extends Exception {
    public TiendaException(String mensaje) {
        super(mensaje);
    }
}

class Producto {
    private String codigo;
    private String nombre;
    private int precio;
    private int stock;

    public Producto(String codigo, String nombre, int precio, int stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    public String getNombre() {
        return nombre;
    }

    public int getPrecio() {
        return precio;
    }

    public int getStock() {
        return stock;
    }

    public void descontar(int cantidad) {
        stock -= cantidad;
    }

    public String aCsv() {
        return codigo + "," + nombre + "," + precio + "," + stock;
    }
}

class Tienda {
    private TreeMap<String, Producto> catalogo = new TreeMap<>();
    private LinkedHashMap<String, Integer> carro = new LinkedHashMap<>();

    public void cargar(String archivo) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivo))) {
            sc.nextLine();
            while (sc.hasNextLine()) {
                String[] c = sc.nextLine().split(",");
                catalogo.put(c[0], new Producto(c[0], c[1], Integer.parseInt(c[2]), Integer.parseInt(c[3])));
            }
        }
    }

    public void guardar(String archivo) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(archivo)) {
            salida.println("codigo,nombre,precio,stock");
            for (Producto p : catalogo.values()) {
                salida.println(p.aCsv());
            }
        }
    }

    private Producto buscar(String codigo) throws TiendaException {
        Producto p = catalogo.get(codigo);
        if (p == null) {
            throw new TiendaException("no existe el producto " + codigo);
        }
        return p;
    }

    public Producto agregar(String codigo, int cantidad) throws TiendaException {
        Producto p = buscar(codigo);
        int total = carro.getOrDefault(codigo, 0) + cantidad;
        if (total > p.getStock()) {
            throw new TiendaException("solo quedan " + p.getStock() + " de " + p.getNombre());
        }
        carro.put(codigo, total);
        return p;
    }

    public Producto quitar(String codigo) throws TiendaException {
        Producto p = buscar(codigo);
        if (!carro.containsKey(codigo)) {
            throw new TiendaException(p.getNombre() + " no está en el carro");
        }
        carro.remove(codigo);
        return p;
    }

    public boolean carroVacio() {
        return carro.isEmpty();
    }

    // Una línea por producto del carro, y el total al final.
    public int detalle(StringBuilder lineas) {
        int total = 0;
        for (String codigo : carro.keySet()) {
            Producto p = catalogo.get(codigo);
            int subtotal = carro.get(codigo) * p.getPrecio();
            lineas.append(carro.get(codigo)).append(" x ").append(p.getNombre());
            lineas.append(" = $").append(subtotal).append('\n');
            total += subtotal;
        }
        return total;
    }

    public int pagar(String archivo) throws TiendaException, FileNotFoundException {
        if (carro.isEmpty()) {
            throw new TiendaException("el carro está vacío");
        }
        StringBuilder lineas = new StringBuilder();
        int total = detalle(lineas);
        int neto = total * 100 / 119;
        try (PrintWriter boleta = new PrintWriter(archivo)) {
            boleta.println("BOLETA");
            boleta.print(lineas);
            boleta.println("Neto: $" + neto);
            boleta.println("IVA: $" + (total - neto));
            boleta.println("Total: $" + total);
        }
        for (String codigo : carro.keySet()) {
            catalogo.get(codigo).descontar(carro.get(codigo));
        }
        carro.clear();
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Tienda tienda = new Tienda();
        try {
            tienda.cargar("productos.csv");
        } catch (FileNotFoundException e) {
            System.out.println("No existe productos.csv");
            return;
        }
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("agregar")) {
                    String codigo = sc.next();
                    int cantidad = sc.nextInt();
                    Producto p = tienda.agregar(codigo, cantidad);
                    System.out.println("Agregado: " + cantidad + " x " + p.getNombre());
                } else if (orden.equals("quitar")) {
                    System.out.println("Quitado: " + tienda.quitar(sc.next()).getNombre());
                } else if (orden.equals("carro")) {
                    if (tienda.carroVacio()) {
                        System.out.println("El carro está vacío");
                    } else {
                        StringBuilder lineas = new StringBuilder();
                        int total = tienda.detalle(lineas);
                        System.out.print(lineas);
                        System.out.println("Total: $" + total);
                    }
                } else {
                    System.out.println("Pagado: $" + tienda.pagar("boleta.txt"));
                }
            } catch (TiendaException e) {
                System.out.println("Error: " + e.getMessage());
            } catch (FileNotFoundException e) {
                System.out.println("Error: no pude escribir la boleta");
            }
        }
        try {
            tienda.guardar("productos.csv");
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar productos.csv");
        }
    }
}
```

<!-- explicacion -->
El carro guarda solo códigos y cantidades, y el catálogo sabe todo lo demás: así un precio vive en un único lugar. `detalle` arma las líneas en un `StringBuilder` para que `carro` y la boleta usen exactamente el mismo formato. El stock se descuenta después de escribir la boleta: si el archivo no se pudiera escribir, la venta no habría ocurrido y el inventario seguiría intacto.

Este es el diagrama de clases de la solución:

```text
+----------------------------------------------------+         +-----------+
| Tienda                                             |         | Exception |
+----------------------------------------------------+         +-----------+
| - catalogo: TreeMap<String,Producto>               |               ^
| - carro: LinkedHashMap<String,Integer>             |               |
+----------------------------------------------------+      +-----------------+
| + cargar(archivo: String)                          |      | TiendaException |
| + guardar(archivo: String)                         |      +-----------------+
| - buscar(codigo: String): Producto                 |
| + agregar(codigo: String, cantidad: int): Producto |
| + quitar(codigo: String): Producto                 |
| + carroVacio(): boolean                            |
| + detalle(lineas: StringBuilder): int              |
| + pagar(archivo: String): int                      |
+----------------------------------------------------+
                          <> 1
                          |
                          | *
            +----------------------------+
            | Producto                   |
            +----------------------------+
            | - codigo: String           |
            | - nombre: String           |
            | - precio: int              |
            | - stock: int               |
            +----------------------------+
            | + getNombre(): String      |
            | + getPrecio(): int         |
            | + getStock(): int          |
            | + descontar(cantidad: int) |
            | + aCsv(): String           |
            +----------------------------+
```
