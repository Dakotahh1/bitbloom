---
title: Tienda con ofertas
difficulty: dificil
minutes: 18
tags:
  - polimorfismo
  - sobrescritura
summary: Productos normales, en oferta y en pack, cobrados con un solo método.
hints:
  - Producto tiene nombre, precio y un método total(int cantidad). Las ofertas sobrescriben total.
  - text: Una oferta de porcentaje cobra precio * cantidad y le resta el descuento, calculado con división entera.
    after: 2
  - text: Un pack "lleva n, paga m" cobra (cantidad / n) * m unidades más las que sobran, cantidad % n, a precio normal.
    after: 3
tests:
  - in: |-
      normal Cuaderno 1990
      descuento Mochila 25000 20
      pack Jugo 800 3 2
      compra Cuaderno 2
      compra Mochila 1
      compra Jugo 7
      compra Lapiz 1
    out: |
      2 x Cuaderno: $3980
      1 x Mochila: $20000
      7 x Jugo: $4000
      Lapiz no existe
      Total: $27980
  - in: |-
      pack Yogur 500 2 1
      compra Yogur 1
    out: |
      1 x Yogur: $500
      Total: $500
  - in: |-
      descuento A 999 50
      pack B 100 4 3
      compra A 1
      compra B 8
      compra A 3
    hidden: true
    out: |
      1 x A: $500
      8 x B: $600
      3 x A: $1499
      Total: $2599
---

Una tienda vende productos a precio normal, con un porcentaje de descuento, o en pack del tipo "lleva n y paga m". Escribe una clase `Producto` y una subclase por cada tipo de oferta, de modo que el total de una compra se calcule siempre con el mismo método.

El diagrama de clases es:

```text
                +-----------------------------+
                | Producto                    |
                +-----------------------------+
                | - nombre: String            |
                | # precio: int               |
                +-----------------------------+
                | + getNombre(): String       |
                | + total(cantidad: int): int |
                +-----------------------------+
                               ^
                               |
               +---------------+----------------+
               |                                |
+-----------------------------+  +-----------------------------+
| ConDescuento                |  | EnPack                      |
+-----------------------------+  +-----------------------------+
| - porcentaje: int           |  | - lleva: int                |
+-----------------------------+  | - paga: int                 |
| + total(cantidad: int): int |  +-----------------------------+
+-----------------------------+  | + total(cantidad: int): int |
                                 +-----------------------------+
```

Lee la definición de los productos y después las compras, hasta que se acabe la entrada:

- `normal nombre precio`
- `descuento nombre precio porcentaje`: el descuento se calcula sobre el total de la compra, con división entera.
- `pack nombre precio n m`
- `compra nombre cantidad`: muestra `cantidad x nombre: $total`, o `nombre no existe`.

Al final, muestra el total de todas las compras.

Con esta entrada:

```text
normal Cuaderno 1990
descuento Mochila 25000 20
pack Jugo 800 3 2
compra Cuaderno 2
compra Mochila 1
compra Jugo 7
compra Lapiz 1
```

la salida es:

```output
2 x Cuaderno: $3980
1 x Mochila: $20000
7 x Jugo: $4000
Lapiz no existe
Total: $27980
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

class Producto {
    private String nombre;
    protected int precio;

    public Producto(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public String getNombre() {
        return nombre;
    }

    public int total(int cantidad) {
        return precio * cantidad;
    }
}

class ConDescuento extends Producto {
    private int porcentaje;

    public ConDescuento(String nombre, int precio, int porcentaje) {
        super(nombre, precio);
        this.porcentaje = porcentaje;
    }

    @Override
    public int total(int cantidad) {
        int bruto = super.total(cantidad);
        return bruto - bruto * porcentaje / 100;
    }
}

class EnPack extends Producto {
    private int lleva;
    private int paga;

    public EnPack(String nombre, int precio, int lleva, int paga) {
        super(nombre, precio);
        this.lleva = lleva;
        this.paga = paga;
    }

    @Override
    public int total(int cantidad) {
        int unidadesCobradas = cantidad / lleva * paga + cantidad % lleva;
        return precio * unidadesCobradas;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HashMap<String, Producto> catalogo = new HashMap<>();
        int totalGeneral = 0;
        while (sc.hasNext()) {
            String orden = sc.next();
            String nombre = sc.next();
            if (orden.equals("normal")) {
                catalogo.put(nombre, new Producto(nombre, sc.nextInt()));
            } else if (orden.equals("descuento")) {
                catalogo.put(nombre, new ConDescuento(nombre, sc.nextInt(), sc.nextInt()));
            } else if (orden.equals("pack")) {
                catalogo.put(nombre, new EnPack(nombre, sc.nextInt(), sc.nextInt(), sc.nextInt()));
            } else {
                int cantidad = sc.nextInt();
                Producto p = catalogo.get(nombre);
                if (p == null) {
                    System.out.println(nombre + " no existe");
                } else {
                    int total = p.total(cantidad);
                    totalGeneral += total;
                    System.out.println(cantidad + " x " + nombre + ": $" + total);
                }
            }
        }
        System.out.println("Total: $" + totalGeneral);
    }
}
```

<!-- explicacion -->
La caja registradora, el `else` final, no sabe de ofertas: le pide a cada producto su total y cada uno lo calcula a su manera. Agregar una oferta nueva, como "segunda unidad a mitad de precio", es escribir otra subclase, sin tocar el resto. En el ejemplo, 7 jugos con "lleva 3, paga 2" son dos packs, que cobran 4 unidades, más 1 suelta: 5 unidades de $800.
