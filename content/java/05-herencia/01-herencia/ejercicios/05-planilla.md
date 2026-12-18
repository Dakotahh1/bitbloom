---
title: Planilla de sueldos
difficulty: media
minutes: 15
tags:
  - polimorfismo
summary: Tres formas de calcular un sueldo en una sola planilla.
hints:
  - Empleado tiene nombre y un método sueldo(). PorHora y Vendedor extienden a Empleado y sobrescriben sueldo().
  - text: La comisión de un vendedor es ventas * porcentaje / 100, con división entera, sumada a su sueldo base.
    after: 2
  - text: Recorre la lista una vez para mostrar, sumar y encontrar el mayor sueldo.
    after: 3
tests:
  - in: |-
      fijo Luis 900000
      hora Sofia 120 6500
      vendedor Bruno 400000 5000000 8
      fijo Ana 1100000
    out: |
      Luis: $900000
      Sofia: $780000
      Bruno: $800000
      Ana: $1100000
      Total: $3580000
      Mayor sueldo: Ana
  - in: hora Pip 0 10000
    out: |
      Pip: $0
      Total: $0
      Mayor sueldo: Pip
  - in: |-
      vendedor A 100 999 1
      hora B 3 33
      fijo C 109
    hidden: true
    out: |
      A: $109
      B: $99
      C: $109
      Total: $317
      Mayor sueldo: A
---

Una empresa paga de tres formas: un sueldo fijo; por hora, con las horas trabajadas por el valor de la hora; o como vendedor, con un sueldo base más un porcentaje de lo que vendió, calculado con división entera. Escribe una clase `Empleado` y una subclase por cada forma de pago que lo necesite.

El diagrama de clases es:

```text
        +-----------------------+
        | Empleado              |
        +-----------------------+
        | - nombre: String      |
        | - sueldoFijo: int     |
        +-----------------------+
        | + getNombre(): String |
        | + sueldo(): int       |
        | + toString(): String  |
        +-----------------------+
                    ^
                    |
         +----------+-----------+
         |                      |
+------------------+  +-------------------+
| PorHora          |  | Vendedor          |
+------------------+  +-------------------+
| - horas: int     |  | - ventas: int     |
| - valorHora: int |  | - porcentaje: int |
+------------------+  +-------------------+
| + sueldo(): int  |  | + sueldo(): int   |
+------------------+  +-------------------+
```

Lee empleados hasta que se acabe la entrada, cada uno en una línea: `fijo nombre sueldo`, `hora nombre horas valor` o `vendedor nombre base ventas porcentaje`. Muestra el sueldo de cada uno, el total de la planilla y quién gana más; si hay empate, el primero que llegó.

Con esta entrada:

```text
fijo Luis 900000
hora Sofia 120 6500
vendedor Bruno 400000 5000000 8
fijo Ana 1100000
```

la salida es:

```output
Luis: $900000
Sofia: $780000
Bruno: $800000
Ana: $1100000
Total: $3580000
Mayor sueldo: Ana
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Empleado {
    private String nombre;
    private int sueldoFijo;

    public Empleado(String nombre, int sueldoFijo) {
        this.nombre = nombre;
        this.sueldoFijo = sueldoFijo;
    }

    public String getNombre() {
        return nombre;
    }

    public int sueldo() {
        return sueldoFijo;
    }

    @Override
    public String toString() {
        return nombre + ": $" + sueldo();
    }
}

class PorHora extends Empleado {
    private int horas;
    private int valorHora;

    public PorHora(String nombre, int horas, int valorHora) {
        super(nombre, 0);
        this.horas = horas;
        this.valorHora = valorHora;
    }

    @Override
    public int sueldo() {
        return horas * valorHora;
    }
}

class Vendedor extends Empleado {
    private int ventas;
    private int porcentaje;

    public Vendedor(String nombre, int base, int ventas, int porcentaje) {
        super(nombre, base);
        this.ventas = ventas;
        this.porcentaje = porcentaje;
    }

    @Override
    public int sueldo() {
        return super.sueldo() + ventas * porcentaje / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Empleado> planilla = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            String nombre = sc.next();
            if (tipo.equals("fijo")) {
                planilla.add(new Empleado(nombre, sc.nextInt()));
            } else if (tipo.equals("hora")) {
                planilla.add(new PorHora(nombre, sc.nextInt(), sc.nextInt()));
            } else {
                planilla.add(new Vendedor(nombre, sc.nextInt(), sc.nextInt(), sc.nextInt()));
            }
        }
        int total = 0;
        Empleado mayor = planilla.get(0);
        for (Empleado e : planilla) {
            System.out.println(e);
            total += e.sueldo();
            if (e.sueldo() > mayor.sueldo()) {
                mayor = e;
            }
        }
        System.out.println("Total: $" + total);
        System.out.println("Mayor sueldo: " + mayor.getNombre());
    }
}
```

<!-- explicacion -->
Un empleado por hora no tiene sueldo fijo, así que su constructor le pasa 0 a la superclase y su `sueldo()` no lo usa. El vendedor sí reutiliza la base con `super.sueldo()`. Ojo con el orden de `ventas * porcentaje / 100`: multiplicar primero conserva la precisión. Con `ventas / 100 * porcentaje`, la división corta antes de multiplicar, y $150 en ventas al 50 % darían $50 de comisión en vez de $75.
