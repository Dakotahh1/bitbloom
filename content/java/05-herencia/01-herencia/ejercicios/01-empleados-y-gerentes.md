---
title: Empleados y gerentes
difficulty: facil
minutes: 8
tags:
  - extends
  - super
summary: Completa una subclase que agrega un bono al sueldo.
hints:
  - Gerente extends Empleado y su constructor llama a super(nombre, sueldoBase) antes de guardar el bono.
  - text: Sobrescribe sueldo() con @Override y devuelve super.sueldo() + bono.
    after: 2
tests:
  - in: |-
      E Luis 900000
      G Ana 1500000 400000
      E Pip 450000
    out: |
      Luis: $900000
      Ana: $1900000
      Pip: $450000
      Total: $3250000
  - in: G Sofia 2000000 0
    out: |
      Sofia: $2000000
      Total: $2000000
  - in: |-
      G A 1 1
      G B 2 2
    hidden: true
    out: |
      A: $2
      B: $4
      Total: $6
---

`Empleado` y el `main` ya están escritos. Completa `Gerente`: es un empleado que además tiene un bono, y su sueldo es el sueldo base más el bono.

Con esta entrada:

```text
E Luis 900000
G Ana 1500000 400000
E Pip 450000
```

la salida es:

```output
Luis: $900000
Ana: $1900000
Pip: $450000
Total: $3250000
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Empleado {
    private String nombre;
    private int sueldoBase;

    public Empleado(String nombre, int sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    public int sueldo() {
        return sueldoBase;
    }

    @Override
    public String toString() {
        return nombre + ": $" + sueldo();
    }
}

class Gerente {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Empleado> planilla = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("E")) {
                planilla.add(new Empleado(sc.next(), sc.nextInt()));
            } else {
                planilla.add(new Gerente(sc.next(), sc.nextInt(), sc.nextInt()));
            }
        }
        int total = 0;
        for (Empleado e : planilla) {
            System.out.println(e);
            total += e.sueldo();
        }
        System.out.println("Total: $" + total);
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Empleado {
    private String nombre;
    private int sueldoBase;

    public Empleado(String nombre, int sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    public int sueldo() {
        return sueldoBase;
    }

    @Override
    public String toString() {
        return nombre + ": $" + sueldo();
    }
}

class Gerente extends Empleado {
    private int bono;

    public Gerente(String nombre, int sueldoBase, int bono) {
        super(nombre, sueldoBase);
        this.bono = bono;
    }

    @Override
    public int sueldo() {
        return super.sueldo() + bono;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Empleado> planilla = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("E")) {
                planilla.add(new Empleado(sc.next(), sc.nextInt()));
            } else {
                planilla.add(new Gerente(sc.next(), sc.nextInt(), sc.nextInt()));
            }
        }
        int total = 0;
        for (Empleado e : planilla) {
            System.out.println(e);
            total += e.sueldo();
        }
        System.out.println("Total: $" + total);
    }
}
```

<!-- explicacion -->
`Gerente` no repite el nombre, el sueldo base ni el `toString`: los hereda. Y el `toString` heredado muestra el sueldo correcto del gerente, porque llama a `sueldo()` y para un gerente esa llamada usa su versión. Sin el `extends`, la lista de empleados no aceptaría gerentes y el `main` no compilaría.

<!-- pasos -->
1. Un gerente es un empleado: dilo en la primera línea de su clase.
2. Solo necesita un atributo nuevo, el bono.
3. Su constructor le pasa el nombre y el sueldo base a su superclase, y guarda el bono.
4. Su sueldo es el de un empleado más el bono. Lo primero pídeselo a la superclase.

<!-- ojo -->
El sueldo base es privado de Empleado, así que desde Gerente no lo puedes nombrar.
