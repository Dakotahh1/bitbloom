---
title: Medios de pago
difficulty: facil
minutes: 10
tags:
  - abstract
  - polimorfismo
summary: Cada medio de pago calcula su propia comisión.
tests:
  - in: |-
      credito 10000
      efectivo 5000
      debito 25000
      transferencia 1000
      credito 5000
    out: |
      credito $10000: comisión $300
      efectivo $5000: comisión $0
      debito $25000: comisión $250
      transferencia $1000: comisión $150
      credito $5000: comisión $200
      Comisiones: $900
  - in: efectivo 100
    out: |
      efectivo $100: comisión $0
      Comisiones: $0
  - in: |-
      debito 99
      credito 6667
      transferencia 0
    hidden: true
    out: |
      debito $99: comisión $0
      credito $6667: comisión $200
      transferencia $0: comisión $150
      Comisiones: $350
---

Una tienda cobra una comisión según el medio de pago, siempre con división entera:

- efectivo: sin comisión;
- débito: el 1 % del monto;
- crédito: el 3 % del monto, pero nunca menos de $200;
- transferencia: $150 fijos.

Escribe una clase abstracta `MedioPago` con un método abstracto `int comision(int monto)` y una subclase por cada medio.

El diagrama de clases es:

```text
      +-----------------------------------------+
      | MedioPago {abstracta}                   |
      +-----------------------------------------+
      | + comision(monto: int): int {abstracto} |
      +-----------------------------------------+
                           ^
                           |
     +-------------+-------+-----+----------------+
     |             |             |                |
+----------+  +----------+  +----------+  +---------------+
| Efectivo |  | Debito   |  | Credito  |  | Transferencia |
+----------+  +----------+  +----------+  +---------------+
```

Lee pagos hasta que se acabe la entrada, cada uno con el medio y el monto. Muestra la comisión de cada pago y el total de comisiones.

Con esta entrada:

```text
credito 10000
efectivo 5000
debito 25000
transferencia 1000
credito 5000
```

la salida es:

```output
credito $10000: comisión $300
efectivo $5000: comisión $0
debito $25000: comisión $250
transferencia $1000: comisión $150
credito $5000: comisión $200
Comisiones: $900
```

<!-- solucion -->
```java
import java.util.Scanner;

abstract class MedioPago {
    public abstract int comision(int monto);
}

class Efectivo extends MedioPago {
    @Override
    public int comision(int monto) {
        return 0;
    }
}

class Debito extends MedioPago {
    @Override
    public int comision(int monto) {
        return monto / 100;
    }
}

class Credito extends MedioPago {
    @Override
    public int comision(int monto) {
        return Math.max(200, monto * 3 / 100);
    }
}

class Transferencia extends MedioPago {
    @Override
    public int comision(int monto) {
        return 150;
    }
}

public class Main {
    static MedioPago crear(String medio) {
        if (medio.equals("efectivo")) {
            return new Efectivo();
        } else if (medio.equals("debito")) {
            return new Debito();
        } else if (medio.equals("credito")) {
            return new Credito();
        }
        return new Transferencia();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int total = 0;
        while (sc.hasNext()) {
            String medio = sc.next();
            int monto = sc.nextInt();
            int c = crear(medio).comision(monto);
            total += c;
            System.out.println(medio + " $" + monto + ": comisión $" + c);
        }
        System.out.println("Comisiones: $" + total);
    }
}
```

<!-- explicacion -->
El método `crear` es el único lugar que conoce los nombres de los medios; el resto del programa solo usa `MedioPago`. Agregar un medio nuevo es escribir una subclase y una línea en `crear`. El mínimo del crédito es un `Math.max`: se cobra el 3 % o $200, lo que sea mayor.
