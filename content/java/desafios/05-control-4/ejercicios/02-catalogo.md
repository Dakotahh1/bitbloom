---
title: Catálogo sin repetidos
difficulty: media
minutes: 15
tags:
  - equals
  - listas
summary: Un catálogo que reconoce productos por su código con equals.
tests:
  - in: |-
      agregar C1 Cuaderno 1990
      agregar L2 Lapiz 350
      agregar C1 Carpeta 2500
      precio L2 400
      quitar C9
      lista
      quitar C1
      precio C1 100
      lista
      fin
    out: |
      Agregado C1
      Agregado L2
      C1 ya existe
      L2 ahora cuesta $400
      C9 no existe
      C1 Cuaderno $1990
      L2 Lapiz $400
      Quitado C1
      C1 no existe
      L2 Lapiz $400
  - in: |-
      lista
      fin
    out: |
      Catálogo vacío
  - in: |-
      agregar A a 1
      quitar A
      agregar A b 2
      agregar B c 3
      precio A 5
      lista
      fin
    hidden: true
    out: |
      Agregado A
      Quitado A
      Agregado A
      Agregado B
      A ahora cuesta $5
      A b $5
      B c $3
---

Escribe una clase `Producto` con código, nombre y precio, cuyo `equals` considere iguales a dos productos con el mismo código, aunque el resto sea distinto, y un `hashCode` acorde. Guarda el catálogo en un `ArrayList<Producto>` y usa sus métodos `contains`, `remove` e `indexOf` para buscar por código. Lee órdenes hasta `fin`:

- `agregar código nombre precio`: muestra `Agregado código`, o `código ya existe`.
- `quitar código`: muestra `Quitado código`, o `código no existe`.
- `precio código nuevo`: cambia el precio y muestra `código ahora cuesta $nuevo`, o `código no existe`.
- `lista`: muestra cada producto como `código nombre $precio`, en el orden en que se agregaron, o `Catálogo vacío`.

Con esta entrada:

```text
agregar C1 Cuaderno 1990
agregar L2 Lapiz 350
agregar C1 Carpeta 2500
precio L2 400
quitar C9
lista
quitar C1
precio C1 100
lista
fin
```

la salida es:

```output
Agregado C1
Agregado L2
C1 ya existe
L2 ahora cuesta $400
C9 no existe
C1 Cuaderno $1990
L2 Lapiz $400
Quitado C1
C1 no existe
L2 Lapiz $400
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Objects;
import java.util.Scanner;

class Producto {
    private String codigo;
    private String nombre;
    private int precio;

    public Producto(String codigo, String nombre, int precio) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
    }

    public void setPrecio(int precio) {
        this.precio = precio;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Producto otro)) {
            return false;
        }
        return codigo.equals(otro.codigo);
    }

    @Override
    public int hashCode() {
        return Objects.hash(codigo);
    }

    @Override
    public String toString() {
        return codigo + " " + nombre + " $" + precio;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Producto> catalogo = new ArrayList<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("lista")) {
                if (catalogo.isEmpty()) {
                    System.out.println("Catálogo vacío");
                }
                for (Producto p : catalogo) {
                    System.out.println(p);
                }
            } else {
                String codigo = sc.next();
                Producto clave = new Producto(codigo, "", 0);
                if (orden.equals("agregar")) {
                    Producto nuevo = new Producto(codigo, sc.next(), sc.nextInt());
                    if (catalogo.contains(nuevo)) {
                        System.out.println(codigo + " ya existe");
                    } else {
                        catalogo.add(nuevo);
                        System.out.println("Agregado " + codigo);
                    }
                } else if (orden.equals("quitar")) {
                    if (catalogo.remove(clave)) {
                        System.out.println("Quitado " + codigo);
                    } else {
                        System.out.println(codigo + " no existe");
                    }
                } else {
                    int nuevo = sc.nextInt();
                    int i = catalogo.indexOf(clave);
                    if (i == -1) {
                        System.out.println(codigo + " no existe");
                    } else {
                        catalogo.get(i).setPrecio(nuevo);
                        System.out.println(codigo + " ahora cuesta $" + nuevo);
                    }
                }
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Con `equals` por código, un producto "de mentira" que solo tiene el código sirve de clave para buscar: `contains`, `remove` e `indexOf` lo comparan con cada producto de la lista usando ese `equals`. Sin sobrescribirlo, ninguno de los tres encontraría nada, porque compararían referencias.
