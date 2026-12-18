---
title: Nómina con bonos
difficulty: dificil
minutes: 30
tags:
  - interfaces
  - TreeMap
  - Comparator
summary: Sueldos de tres tipos, bonos para algunos y totales por departamento.
tests:
  - in: |-
      planta Luis Finanzas 950000
      ventas Sofia Comercial 500000 12000000
      jefe Ana Finanzas 1800000 4
      ventas Bruno Comercial 450000 3000000
      planta Pip Soporte 700000
    out: |
      Ana (Finanzas): $2000000
      Sofia (Comercial): $1100000
      Luis (Finanzas): $950000
      Pip (Soporte): $700000
      Bruno (Comercial): $600000
      Comercial: $1700000
      Finanzas: $2950000
      Soporte: $700000
      Bonos: $950000
  - in: planta Uno Uno 1
    out: |
      Uno (Uno): $1
      Uno: $1
      Bonos: $0
  - in: |-
      jefe A X 100 0
      ventas B X 100 2000
      planta C Y 200
    hidden: true
    out: |
      B (X): $200
      C (Y): $200
      A (X): $100
      X: $300
      Y: $200
      Bonos: $100
---

Una empresa tiene tres tipos de empleados, cada uno de un departamento:

- planta: recibe su sueldo, sin bono;
- ventas: recibe un sueldo base y un bono del 5 % de lo que vendió, con división entera;
- jefe: recibe su sueldo y un bono de $50000 por cada persona a su cargo.

Escribe una clase abstracta `Empleado`, con nombre, departamento y un método abstracto para el sueldo base, y una interfaz `Bonificable` con un método `bono()`, que implementan solo los vendedores y los jefes.

El diagrama de clases es:

```text
                   +---------------------------------+
                   | Empleado {abstracta}            |
                   +---------------------------------+
                   | - nombre: String                |
                   | - depto: String                 |
                   +---------------------------------+
                   | + getNombre(): String           |
                   | + getDepto(): String            |
                   | + sueldoBase(): int {abstracto} |
                   | + total(): int                  |
                   | + toString(): String            |
                   +---------------------------------+
                                    ^
                                    |
           +------------------------+------------------------+
           |                        |                        |
+---------------------+  +---------------------+  +---------------------+
| Planta              |  | Vendedor            |  | Jefe                |
+---------------------+  +---------------------+  +---------------------+
| - sueldo: int       |  | - base: int         |  | - sueldo: int       |
+---------------------+  | - ventas: int       |  | - personas: int     |
| + sueldoBase(): int |  +---------------------+  +---------------------+
+---------------------+  | + sueldoBase(): int |  | + sueldoBase(): int |
                         | + bono(): int       |  | + bono(): int       |
                         +---------------------+  +---------------------+

    +---------------+
    | <<interfaz>>  |
    | Bonificable   |
    +---------------+
    | + bono(): int |
    +---------------+
            ^
            :
     +......+......+
     :             :
+----------+  +----------+
| Vendedor |  | Jefe     |
+----------+  +----------+
```

Lee empleados hasta que se acabe la entrada, cada uno como `planta nombre depto sueldo`, `ventas nombre depto base ventas` o `jefe nombre depto sueldo personas`.

Muestra cada empleado con lo que recibe en total, de mayor a menor y por nombre si empatan; después, el total de cada departamento en orden alfabético, y al final cuánto se pagó en bonos.

Con esta entrada:

```text
planta Luis Finanzas 950000
ventas Sofia Comercial 500000 12000000
jefe Ana Finanzas 1800000 4
ventas Bruno Comercial 450000 3000000
planta Pip Soporte 700000
```

la salida es:

```output
Ana (Finanzas): $2000000
Sofia (Comercial): $1100000
Luis (Finanzas): $950000
Pip (Soporte): $700000
Bruno (Comercial): $600000
Comercial: $1700000
Finanzas: $2950000
Soporte: $700000
Bonos: $950000
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;
import java.util.TreeMap;

interface Bonificable {
    int bono();
}

abstract class Empleado {
    private String nombre;
    private String depto;

    public Empleado(String nombre, String depto) {
        this.nombre = nombre;
        this.depto = depto;
    }

    public String getNombre() {
        return nombre;
    }

    public String getDepto() {
        return depto;
    }

    public abstract int sueldoBase();

    public int total() {
        int t = sueldoBase();
        if (this instanceof Bonificable b) {
            t += b.bono();
        }
        return t;
    }

    @Override
    public String toString() {
        return nombre + " (" + depto + "): $" + total();
    }
}

class Planta extends Empleado {
    private int sueldo;

    public Planta(String nombre, String depto, int sueldo) {
        super(nombre, depto);
        this.sueldo = sueldo;
    }

    @Override
    public int sueldoBase() {
        return sueldo;
    }
}

class Vendedor extends Empleado implements Bonificable {
    private int base;
    private int ventas;

    public Vendedor(String nombre, String depto, int base, int ventas) {
        super(nombre, depto);
        this.base = base;
        this.ventas = ventas;
    }

    @Override
    public int sueldoBase() {
        return base;
    }

    @Override
    public int bono() {
        return ventas * 5 / 100;
    }
}

class Jefe extends Empleado implements Bonificable {
    private int sueldo;
    private int personas;

    public Jefe(String nombre, String depto, int sueldo, int personas) {
        super(nombre, depto);
        this.sueldo = sueldo;
        this.personas = personas;
    }

    @Override
    public int sueldoBase() {
        return sueldo;
    }

    @Override
    public int bono() {
        return 50000 * personas;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Empleado> nomina = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            String nombre = sc.next();
            String depto = sc.next();
            if (tipo.equals("planta")) {
                nomina.add(new Planta(nombre, depto, sc.nextInt()));
            } else if (tipo.equals("ventas")) {
                nomina.add(new Vendedor(nombre, depto, sc.nextInt(), sc.nextInt()));
            } else {
                nomina.add(new Jefe(nombre, depto, sc.nextInt(), sc.nextInt()));
            }
        }
        nomina.sort(Comparator.comparing(Empleado::total).reversed().thenComparing(Empleado::getNombre));
        TreeMap<String, Integer> porDepto = new TreeMap<>();
        int bonos = 0;
        for (Empleado e : nomina) {
            System.out.println(e);
            porDepto.put(e.getDepto(), porDepto.getOrDefault(e.getDepto(), 0) + e.total());
            if (e instanceof Bonificable b) {
                bonos += b.bono();
            }
        }
        for (String d : porDepto.keySet()) {
            System.out.println(d + ": $" + porDepto.get(d));
        }
        System.out.println("Bonos: $" + bonos);
    }
}
```

<!-- explicacion -->
El total se calcula en un solo lugar, `Empleado.total()`, que pregunta si el propio objeto es bonificable. Así el comparador, el `toString` y los totales por departamento usan la misma cuenta. Otra opción válida es que `Empleado` tenga un `bono()` que devuelva 0 y las subclases lo sobrescriban, sin interfaz; el enunciado pide la interfaz para practicar las dos ideas juntas.
