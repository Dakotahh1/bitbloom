---
title: Inventario persistente
difficulty: dificil
minutes: 25
tags:
  - archivos
  - excepciones propias
  - LinkedHashMap
summary: Carga un inventario, aplica movimientos y lo vuelve a guardar.
hints:
  - Un LinkedHashMap<String, Producto> guarda los productos por código y conserva el orden en que llegaron.
  - text: Las tres órdenes pueden fallar. Lanza una InventarioException con el mensaje desde los métodos del inventario, y atrápala en main.
    after: 2
  - text: Al final, abre inventario.txt con new PrintWriter, que lo reemplaza, y escribe los productos en el orden del mapa.
    after: 3
tests:
  - in: |-
      salida C02 15
      entrada G03 25
      salida L01 200
      nuevo T04 Tijeras 10
      salida X99 1
      nuevo C02 Carpeta 5
      salida T04 10
    files:
      inventario.txt: |
        L01 Lapiz 120
        C02 Cuaderno 40
        G03 Goma 75
    expectedFiles:
      inventario.txt: |
        L01 Lapiz 120
        C02 Cuaderno 25
        G03 Goma 100
        T04 Tijeras 0
    out: |
      Salida de 15 Cuaderno. Quedan 25
      Entrada de 25 Goma. Quedan 100
      Rechazado: no hay 200 de Lapiz (quedan 120)
      Nuevo producto: Tijeras (10)
      Rechazado: no existe el código X99
      Rechazado: el código C02 ya existe
      Salida de 10 Tijeras. Quedan 0
      Aplicadas: 4, rechazadas: 3
  - files:
      inventario.txt: |
        A1 Arroz 3
    out: |
      Aplicadas: 0, rechazadas: 0
  - in: |-
      nuevo B2 Bolsa 4
      entrada A1 1
      salida B2 5
      entrada Z9 2
      salida A1 4
    files:
      inventario.txt: |
        A1 Arroz 3
    expectedFiles:
      inventario.txt: |
        A1 Arroz 0
        B2 Bolsa 4
    hidden: true
    out: |
      Nuevo producto: Bolsa (4)
      Entrada de 1 Arroz. Quedan 4
      Rechazado: no hay 5 de Bolsa (quedan 4)
      Rechazado: no existe el código Z9
      Salida de 4 Arroz. Quedan 0
      Aplicadas: 3, rechazadas: 2
---

El archivo `inventario.txt` tiene un producto por línea: su código, su nombre y su stock. Cárgalo y lee órdenes desde la entrada hasta que se acabe:

- `entrada código cantidad`: suma la cantidad al stock y muestra `Entrada de cantidad nombre. Quedan stock`.
- `salida código cantidad`: la resta y muestra `Salida de cantidad nombre. Quedan stock`. Si no alcanza, se rechaza con `no hay cantidad de nombre (quedan stock)`.
- `nuevo código nombre cantidad`: agrega un producto y muestra `Nuevo producto: nombre (cantidad)`. Si el código ya existe, se rechaza con `el código código ya existe`.

En `entrada` y `salida`, un código que no está se rechaza con `no existe el código código`. Cada orden rechazada muestra `Rechazado: ` y el motivo, y no cambia nada. Al final, guarda el inventario en el mismo archivo, con los productos en el orden original y los nuevos al final, y muestra cuántas órdenes se aplicaron y cuántas se rechazaron.

Con este archivo:

```txt file=inventario.txt
L01 Lapiz 120
C02 Cuaderno 40
G03 Goma 75
```

y esta entrada:

```text
salida C02 15
entrada G03 25
salida L01 200
nuevo T04 Tijeras 10
salida X99 1
nuevo C02 Carpeta 5
salida T04 10
```

la salida es:

```output
Salida de 15 Cuaderno. Quedan 25
Entrada de 25 Goma. Quedan 100
Rechazado: no hay 200 de Lapiz (quedan 120)
Nuevo producto: Tijeras (10)
Rechazado: no existe el código X99
Rechazado: el código C02 ya existe
Salida de 10 Tijeras. Quedan 0
Aplicadas: 4, rechazadas: 3
```

y `inventario.txt` queda así:

```text
L01 Lapiz 120
C02 Cuaderno 25
G03 Goma 100
T04 Tijeras 0
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.LinkedHashMap;
import java.util.Scanner;

class InventarioException extends Exception {
    public InventarioException(String mensaje) {
        super(mensaje);
    }
}

class Producto {
    private String codigo;
    private String nombre;
    private int stock;

    public Producto(String codigo, String nombre, int stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.stock = stock;
    }

    public String getNombre() {
        return nombre;
    }

    public int getStock() {
        return stock;
    }

    public void cambiarStock(int cantidad) {
        stock += cantidad;
    }

    @Override
    public String toString() {
        return codigo + " " + nombre + " " + stock;
    }
}

class Inventario {
    private LinkedHashMap<String, Producto> productos = new LinkedHashMap<>();

    public void cargar(String archivo) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivo))) {
            while (sc.hasNext()) {
                String codigo = sc.next();
                productos.put(codigo, new Producto(codigo, sc.next(), sc.nextInt()));
            }
        }
    }

    public void guardar(String archivo) throws FileNotFoundException {
        try (PrintWriter salida = new PrintWriter(archivo)) {
            for (Producto p : productos.values()) {
                salida.println(p);
            }
        }
    }

    private Producto buscar(String codigo) throws InventarioException {
        Producto p = productos.get(codigo);
        if (p == null) {
            throw new InventarioException("no existe el código " + codigo);
        }
        return p;
    }

    public Producto entrada(String codigo, int cantidad) throws InventarioException {
        Producto p = buscar(codigo);
        p.cambiarStock(cantidad);
        return p;
    }

    public Producto salida(String codigo, int cantidad) throws InventarioException {
        Producto p = buscar(codigo);
        if (cantidad > p.getStock()) {
            throw new InventarioException("no hay " + cantidad + " de " + p.getNombre() + " (quedan " + p.getStock() + ")");
        }
        p.cambiarStock(-cantidad);
        return p;
    }

    public void nuevo(String codigo, String nombre, int cantidad) throws InventarioException {
        if (productos.containsKey(codigo)) {
            throw new InventarioException("el código " + codigo + " ya existe");
        }
        productos.put(codigo, new Producto(codigo, nombre, cantidad));
    }
}

public class Main {
    public static void main(String[] args) {
        Inventario inv = new Inventario();
        try {
            inv.cargar("inventario.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No existe inventario.txt");
            return;
        }
        Scanner sc = new Scanner(System.in);
        int aplicadas = 0;
        int rechazadas = 0;
        while (sc.hasNext()) {
            String orden = sc.next();
            String codigo = sc.next();
            try {
                if (orden.equals("nuevo")) {
                    String nombre = sc.next();
                    int cantidad = sc.nextInt();
                    inv.nuevo(codigo, nombre, cantidad);
                    System.out.println("Nuevo producto: " + nombre + " (" + cantidad + ")");
                } else {
                    int cantidad = sc.nextInt();
                    if (orden.equals("entrada")) {
                        Producto p = inv.entrada(codigo, cantidad);
                        System.out.println("Entrada de " + cantidad + " " + p.getNombre() + ". Quedan " + p.getStock());
                    } else {
                        Producto p = inv.salida(codigo, cantidad);
                        System.out.println("Salida de " + cantidad + " " + p.getNombre() + ". Quedan " + p.getStock());
                    }
                }
                aplicadas++;
            } catch (InventarioException e) {
                System.out.println("Rechazado: " + e.getMessage());
                rechazadas++;
            }
        }
        try {
            inv.guardar("inventario.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar inventario.txt");
        }
        System.out.println("Aplicadas: " + aplicadas + ", rechazadas: " + rechazadas);
    }
}
```

<!-- explicacion -->
`Inventario` es el único que sabe cómo se guardan los productos y qué reglas tienen; `main` solo lee órdenes y muestra resultados. Leer todo el archivo al principio y reescribirlo al final es la forma más simple de persistir datos: el archivo queda igual a lo que había en memoria. El `LinkedHashMap` es clave, porque un `HashMap` no conservaría el orden original al guardar.

Este es el diagrama de clases de la solución:

```text
+--------------------------------------------------------+           +-----------+
| Inventario                                             |           | Exception |
+--------------------------------------------------------+           +-----------+
| - productos: LinkedHashMap<String,Producto>            |                 ^
+--------------------------------------------------------+                 |
| + cargar(archivo: String)                              |      +---------------------+
| + guardar(archivo: String)                             |      | InventarioException |
| - buscar(codigo: String): Producto                     |      +---------------------+
| + entrada(codigo: String, cantidad: int): Producto     |
| + salida(codigo: String, cantidad: int): Producto      |
| + nuevo(codigo: String, nombre: String, cantidad: int) |
+--------------------------------------------------------+
                            <> 1
                            |
                            | *
            +-------------------------------+
            | Producto                      |
            +-------------------------------+
            | - codigo: String              |
            | - nombre: String              |
            | - stock: int                  |
            +-------------------------------+
            | + getNombre(): String         |
            | + getStock(): int             |
            | + cambiarStock(cantidad: int) |
            | + toString(): String          |
            +-------------------------------+
```
