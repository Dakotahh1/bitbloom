---
title: Pagos pendientes
difficulty: facil
minutes: 10
tags:
  - interfaces
summary: Tres clases sin relación entre sí que se pagan igual.
hints:
  - Las tres clases implementan Pagable y escriben monto() y descripcion().
  - text: El IVA de una factura es neto * 19 / 100, con división entera. Una cuota es el total dividido por la cantidad de cuotas.
    after: 2
tests:
  - in: |-
      factura Imprenta 10000
      cuota Notebook 600000 12
      multa Biblioteca 1500
    out: |
      Factura de Imprenta: $11900
      Cuota de Notebook: $50000
      Multa por Biblioteca: $1500
      Total del mes: $63400
  - in: multa Estacionamiento 35000
    out: |
      Multa por Estacionamiento: $35000
      Total del mes: $35000
  - in: |-
      factura A 999
      cuota B 100 3
    hidden: true
    out: |
      Factura de A: $1188
      Cuota de B: $33
      Total del mes: $1221
---

`Pagable` y el `main` ya están escritos. Completa las tres clases:

- `Factura(String empresa, int neto)`: el monto es el neto más el 19 % de IVA, con división entera, y la descripción es `Factura de empresa`.
- `Cuota(String compra, int total, int cuotas)`: el monto es el total dividido por las cuotas, con división entera, y la descripción es `Cuota de compra`.
- `Multa(String motivo, int valor)`: el monto es el valor, y la descripción es `Multa por motivo`.

Con esta entrada:

```text
factura Imprenta 10000
cuota Notebook 600000 12
multa Biblioteca 1500
```

la salida es:

```output
Factura de Imprenta: $11900
Cuota de Notebook: $50000
Multa por Biblioteca: $1500
Total del mes: $63400
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

interface Pagable {
    int monto();

    String descripcion();
}

class Factura {

}

class Cuota {

}

class Multa {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Pagable> pagos = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("factura")) {
                pagos.add(new Factura(sc.next(), sc.nextInt()));
            } else if (tipo.equals("cuota")) {
                pagos.add(new Cuota(sc.next(), sc.nextInt(), sc.nextInt()));
            } else {
                pagos.add(new Multa(sc.next(), sc.nextInt()));
            }
        }
        int total = 0;
        for (Pagable p : pagos) {
            System.out.println(p.descripcion() + ": $" + p.monto());
            total += p.monto();
        }
        System.out.println("Total del mes: $" + total);
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

interface Pagable {
    int monto();

    String descripcion();
}

class Factura implements Pagable {
    private String empresa;
    private int neto;

    public Factura(String empresa, int neto) {
        this.empresa = empresa;
        this.neto = neto;
    }

    @Override
    public int monto() {
        return neto + neto * 19 / 100;
    }

    @Override
    public String descripcion() {
        return "Factura de " + empresa;
    }
}

class Cuota implements Pagable {
    private String compra;
    private int total;
    private int cuotas;

    public Cuota(String compra, int total, int cuotas) {
        this.compra = compra;
        this.total = total;
        this.cuotas = cuotas;
    }

    @Override
    public int monto() {
        return total / cuotas;
    }

    @Override
    public String descripcion() {
        return "Cuota de " + compra;
    }
}

class Multa implements Pagable {
    private String motivo;
    private int valor;

    public Multa(String motivo, int valor) {
        this.motivo = motivo;
        this.valor = valor;
    }

    @Override
    public int monto() {
        return valor;
    }

    @Override
    public String descripcion() {
        return "Multa por " + motivo;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Pagable> pagos = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("factura")) {
                pagos.add(new Factura(sc.next(), sc.nextInt()));
            } else if (tipo.equals("cuota")) {
                pagos.add(new Cuota(sc.next(), sc.nextInt(), sc.nextInt()));
            } else {
                pagos.add(new Multa(sc.next(), sc.nextInt()));
            }
        }
        int total = 0;
        for (Pagable p : pagos) {
            System.out.println(p.descripcion() + ": $" + p.monto());
            total += p.monto();
        }
        System.out.println("Total del mes: $" + total);
    }
}
```

<!-- explicacion -->
Ninguna de las tres clases hereda de otra, y sin embargo la lista las acepta a todas: lo único que pide es que se puedan pagar. Con una superclase común, una factura y una multa tendrían que compartir atributos que no tienen sentido para ambas.

<!-- pasos -->
1. Cada clase promete que se puede pagar: dilo en su primera línea.
2. Guarda lo que llega en el constructor.
3. Escribe sus dos métodos, con los nombres que tienen en la interfaz.
4. La factura agrega su IVA, la cuota divide y la multa entrega su valor.

<!-- ojo -->
Las dos divisiones son enteras, así que se pierden los decimales.

<!-- pregunta -->
```quiz
question: Llegan una factura con neto 1000 y una compra de 1000 en 3 cuotas. ¿Cuál es el total del mes?
options:
  - "1333"
  - "1523"
  - "2190"
answer: 1
explain: La factura son 1190 con el IVA, y la cuota, 333.
```
