---
title: Bodega con alertas
difficulty: media
minutes: 25
tags:
  - composición
  - 'null'
summary: Ventas, reposiciones y alertas de stock mínimo en una bodega.
hints:
  - Bodega guarda un Producto[] y la cantidad de productos. Su método buscar recorre el arreglo y devuelve el producto, o null si el código no existe.
  - text: El producto decide si puede vender. Un método boolean vender(int n) descuenta y devuelve true, o devuelve false sin cambiar nada.
    after: 2
  - text: Lee siempre el código y la cantidad antes de buscar, aunque el producto no exista, para que la orden siguiente se lea bien.
    after: 3
tests:
  - in: |-
      3
      C1 Cuaderno 10 5
      L2 Lapiz 3 10
      G3 Goma 20 2
      vender C1 6
      vender L2 5
      alertas
      reponer L2 10
      vender X9 1
      alertas
      fin
    out: |
      Venta de 6 Cuaderno
      Stock insuficiente de Lapiz, quedan 3
      Reponer Cuaderno: 4 de 5
      Reponer Lapiz: 3 de 10
      Lapiz: 13 unidades
      No existe X9
      Reponer Cuaderno: 4 de 5
  - in: |-
      1
      A1 Agenda 1 1
      alertas
      vender A1 1
      alertas
      fin
    out: |
      Sin alertas
      Venta de 1 Agenda
      Reponer Agenda: 0 de 1
  - in: |-
      2
      R1 Regla 5 5
      T2 Tijera 0 1
      vender T2 1
      reponer T2 1
      vender R1 1
      alertas
      reponer R1 1
      alertas
      fin
    hidden: true
    out: |
      Stock insuficiente de Tijera, quedan 0
      Tijera: 1 unidades
      Venta de 1 Regla
      Reponer Regla: 4 de 5
      Regla: 5 unidades
      Sin alertas
---

Escribe una clase `Producto`, con código, nombre, stock y stock mínimo, y una clase `Bodega` que guarde los productos y los busque por código. Un producto necesita reposición cuando su stock está bajo el mínimo.

Lee la cantidad de productos y cada uno con su código, nombre de una palabra, stock y mínimo. Después lee órdenes hasta `fin`:

- `vender código n`: si hay stock, lo descuenta y muestra `Venta de n nombre`; si no, `Stock insuficiente de nombre, quedan s`.
- `reponer código n`: suma al stock y muestra `nombre: s unidades`.
- `alertas`: muestra `Reponer nombre: s de m` por cada producto bajo su mínimo, en el orden en que llegaron, o `Sin alertas`.

Si un código no existe, muestra `No existe` y el código.

Con esta entrada:

```text
3
C1 Cuaderno 10 5
L2 Lapiz 3 10
G3 Goma 20 2
vender C1 6
vender L2 5
alertas
reponer L2 10
vender X9 1
alertas
fin
```

la salida es:

```output
Venta de 6 Cuaderno
Stock insuficiente de Lapiz, quedan 3
Reponer Cuaderno: 4 de 5
Reponer Lapiz: 3 de 10
Lapiz: 13 unidades
No existe X9
Reponer Cuaderno: 4 de 5
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Producto {

}

class Bodega {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Producto {
    private String codigo;
    private String nombre;
    private int stock;
    private int minimo;

    public Producto(String codigo, String nombre, int stock, int minimo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.stock = stock;
        this.minimo = minimo;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getNombre() {
        return nombre;
    }

    public int getStock() {
        return stock;
    }

    public boolean vender(int n) {
        if (n > stock) {
            return false;
        }
        stock -= n;
        return true;
    }

    public void reponer(int n) {
        stock += n;
    }

    public boolean bajoMinimo() {
        return stock < minimo;
    }

    public String alerta() {
        return "Reponer " + nombre + ": " + stock + " de " + minimo;
    }
}

class Bodega {
    private Producto[] productos;
    private int cantidad;

    public Bodega(int maximo) {
        productos = new Producto[maximo];
    }

    public void agregar(Producto p) {
        productos[cantidad] = p;
        cantidad++;
    }

    public Producto buscar(String codigo) {
        for (int i = 0; i < cantidad; i++) {
            if (productos[i].getCodigo().equals(codigo)) {
                return productos[i];
            }
        }
        return null;
    }

    public String alertas() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < cantidad; i++) {
            if (productos[i].bajoMinimo()) {
                if (sb.length() > 0) {
                    sb.append('\n');
                }
                sb.append(productos[i].alerta());
            }
        }
        return sb.length() == 0 ? "Sin alertas" : sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Bodega bodega = new Bodega(n);
        for (int i = 0; i < n; i++) {
            bodega.agregar(new Producto(sc.next(), sc.next(), sc.nextInt(), sc.nextInt()));
        }
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("alertas")) {
                System.out.println(bodega.alertas());
            } else {
                String codigo = sc.next();
                int cantidad = sc.nextInt();
                Producto p = bodega.buscar(codigo);
                if (p == null) {
                    System.out.println("No existe " + codigo);
                } else if (orden.equals("vender")) {
                    if (p.vender(cantidad)) {
                        System.out.println("Venta de " + cantidad + " " + p.getNombre());
                    } else {
                        System.out.println("Stock insuficiente de " + p.getNombre() + ", quedan " + p.getStock());
                    }
                } else {
                    p.reponer(cantidad);
                    System.out.println(p.getNombre() + ": " + p.getStock() + " unidades");
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Las órdenes `vender` y `reponer` leen el código y la cantidad aunque el código no exista, para no dejar números sin leer que se confundirían con la orden siguiente. La bodega no muestra nada por su cuenta: `alertas()` arma el texto y el `main` lo muestra.

<!-- pasos -->
1. El producto guarda sus cuatro datos, vende si le alcanza, repone y dice si está bajo el mínimo.
2. La bodega guarda los productos en un arreglo y busca uno por su código.
3. Por cada orden con código, busca el producto. Si no existe, avisa.
4. Al vender, elige el mensaje según lo que responda el producto.
5. Las alertas recorren los productos y juntan los que están bajo el mínimo.

<!-- ojo -->
Lee bien cuándo hay que reponer: ¿vale también cuando el stock es igual al mínimo?
