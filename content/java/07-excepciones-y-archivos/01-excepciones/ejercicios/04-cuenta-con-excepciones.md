---
title: Cuenta con excepciones
difficulty: media
minutes: 15
tags:
  - excepciones propias
  - throws
summary: Una cuenta que rechaza montos inválidos y giros sin saldo.
hints:
  - SaldoInsuficienteException extiende Exception y guarda el faltante. girar la declara con throws.
  - text: Un monto inválido se avisa con IllegalArgumentException, tanto al depositar como al girar.
    after: 2
  - text: 'En main, un solo try con dos catch: uno para cada excepción, cada uno con su mensaje.'
    after: 3
tests:
  - in: |-
      depositar 5000
      girar 2000
      girar 10000
      depositar -50
      saldo
      girar 3000
      girar 1
    out: |
      Depósito de $5000. Saldo: $5000
      Giro de $2000. Saldo: $3000
      No se pudo girar $10000: faltan $7000
      Error: monto inválido: -50
      Saldo: $3000
      Giro de $3000. Saldo: $0
      No se pudo girar $1: faltan $1
      Operaciones rechazadas: 3
  - in: saldo
    out: |
      Saldo: $0
      Operaciones rechazadas: 0
  - in: |-
      girar 0
      depositar 100
      girar 100
      girar 100
      depositar 0
    hidden: true
    out: |
      Error: monto inválido: 0
      Depósito de $100. Saldo: $100
      Giro de $100. Saldo: $0
      No se pudo girar $100: faltan $100
      Error: monto inválido: 0
      Operaciones rechazadas: 3
---

Escribe una clase `Cuenta`, que parte con saldo cero, y una excepción propia `SaldoInsuficienteException` que guarde cuánto falta. La cuenta tiene dos métodos:

- `depositar(int monto)`: si el monto no es positivo, lanza un `IllegalArgumentException` con el mensaje `monto inválido: ` y el monto.
- `girar(int monto)`: con un monto que no es positivo, lo mismo; si el monto supera el saldo, lanza un `SaldoInsuficienteException`.

Lee órdenes hasta que se acabe la entrada: `depositar monto`, `girar monto` o `saldo`. Muestra el resultado de cada una como en el ejemplo, y al final cuántas operaciones fueron rechazadas.

Con esta entrada:

```text
depositar 5000
girar 2000
girar 10000
depositar -50
saldo
girar 3000
girar 1
```

la salida es:

```output
Depósito de $5000. Saldo: $5000
Giro de $2000. Saldo: $3000
No se pudo girar $10000: faltan $7000
Error: monto inválido: -50
Saldo: $3000
Giro de $3000. Saldo: $0
No se pudo girar $1: faltan $1
Operaciones rechazadas: 3
```

<!-- solucion -->
```java
import java.util.Scanner;

class SaldoInsuficienteException extends Exception {
    private int faltante;

    public SaldoInsuficienteException(int faltante) {
        super("faltan $" + faltante);
        this.faltante = faltante;
    }

    public int getFaltante() {
        return faltante;
    }
}

class Cuenta {
    private int saldo;

    public int getSaldo() {
        return saldo;
    }

    public void depositar(int monto) {
        if (monto <= 0) {
            throw new IllegalArgumentException("monto inválido: " + monto);
        }
        saldo += monto;
    }

    public void girar(int monto) throws SaldoInsuficienteException {
        if (monto <= 0) {
            throw new IllegalArgumentException("monto inválido: " + monto);
        }
        if (monto > saldo) {
            throw new SaldoInsuficienteException(monto - saldo);
        }
        saldo -= monto;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cuenta cuenta = new Cuenta();
        int rechazadas = 0;
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("saldo")) {
                System.out.println("Saldo: $" + cuenta.getSaldo());
                continue;
            }
            int monto = sc.nextInt();
            try {
                if (orden.equals("depositar")) {
                    cuenta.depositar(monto);
                    System.out.println("Depósito de $" + monto + ". Saldo: $" + cuenta.getSaldo());
                } else {
                    cuenta.girar(monto);
                    System.out.println("Giro de $" + monto + ". Saldo: $" + cuenta.getSaldo());
                }
            } catch (SaldoInsuficienteException e) {
                System.out.println("No se pudo girar $" + monto + ": " + e.getMessage());
                rechazadas++;
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
                rechazadas++;
            }
        }
        System.out.println("Operaciones rechazadas: " + rechazadas);
    }
}
```

<!-- explicacion -->
`girar` revisa todo antes de tocar el saldo, así que una operación rechazada no deja la cuenta a medias. `SaldoInsuficienteException` es obligatoria, porque extiende `Exception`: el compilador exige el `throws` en `girar` y el `catch` en `main`. `IllegalArgumentException`, en cambio, es de `RuntimeException`, y se atrapa porque aquí conviene, no porque el compilador lo pida.

<!-- pasos -->
1. La excepción propia recibe cuánto falta, lo guarda y arma su mensaje.
2. Depositar revisa el monto y después suma.
3. Girar revisa primero el monto y después el saldo. Si no alcanza, lanza la tuya con la diferencia.
4. En el programa, cada orden va en un try con un catch por cada tipo de problema.
5. Cada rechazo suma uno a la cuenta final.

<!-- ojo -->
Los dos rechazos se muestran con frases distintas: «Error» y «No se pudo girar».

<!-- pregunta -->
```quiz
question: El saldo es 3000 y piden girar 0. ¿Qué se muestra?
options:
  - "Giro de $0. Saldo: $3000"
  - "Error: monto inválido: 0"
  - "No se pudo girar $0: faltan $0"
answer: 1
explain: El monto tiene que ser positivo, y cero no lo es.
```
