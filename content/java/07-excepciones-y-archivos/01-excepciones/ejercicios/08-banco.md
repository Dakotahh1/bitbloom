---
title: Banco con transferencias
difficulty: dificil
minutes: 25
tags:
  - jerarquía de excepciones
  - TreeMap
summary: Varias excepciones propias que heredan de una misma clase.
hints:
  - BancoException extiende Exception, y las cuatro excepciones del enunciado la extienden a ella. En main basta un catch (BancoException e).
  - text: Guarda los saldos en un TreeMap<String, Integer>, así la orden saldos los muestra en orden alfabético.
    after: 2
  - text: 'transferir revisa todo antes de mover el dinero: el monto, que existan las dos cuentas y el saldo. Si algo falla, nada cambia.'
    after: 3
tests:
  - in: |-
      abrir Ana 50000
      abrir Luis 20000
      transferir Ana Luis 15000
      transferir Luis Pedro 1000
      transferir Luis Ana 40000
      depositar Pedro 500
      abrir Ana 100
      girar Ana -3000
      girar Luis 35000
      saldos
    out: |
      Cuenta de Ana abierta con $50000
      Cuenta de Luis abierta con $20000
      Ana transfirió $15000 a Luis
      Rechazada: no existe la cuenta Pedro
      Rechazada: Luis no tiene $40000 (tiene $35000)
      Rechazada: no existe la cuenta Pedro
      Rechazada: la cuenta Ana ya existe
      Rechazada: monto inválido: -3000
      Luis giró $35000
      Ana: $35000
      Luis: $0
      Rechazadas: 5
  - in: saldos
    out: |
      Rechazadas: 0
  - in: |-
      abrir Zoe 0
      abrir Ana -5
      depositar Zoe 700
      transferir Zoe Ana 1
      girar Zoe 701
      saldos
    hidden: true
    out: |
      Cuenta de Zoe abierta con $0
      Rechazada: monto inválido: -5
      Zoe depositó $700
      Rechazada: no existe la cuenta Ana
      Rechazada: Zoe no tiene $701 (tiene $700)
      Zoe: $700
      Rechazadas: 3
---

Un banco maneja sus errores con una jerarquía de excepciones propias. Escribe una clase `BancoException`, que extiende `Exception`, y cuatro subclases, cada una con su mensaje:

| Excepción | Mensaje |
| --- | --- |
| `MontoInvalidoException` | `monto inválido: ` y el monto |
| `CuentaInexistenteException` | `no existe la cuenta ` y el nombre |
| `CuentaDuplicadaException` | `la cuenta ` y el nombre, y ` ya existe` |
| `SaldoInsuficienteException` | el nombre, ` no tiene $`, el monto, y el saldo entre paréntesis |

Lee órdenes hasta que se acabe la entrada:

- `abrir nombre monto`: abre una cuenta con un monto inicial, que puede ser cero pero no negativo.
- `depositar nombre monto` y `girar nombre monto`: con un monto positivo.
- `transferir origen destino monto`: revisa el monto, que existan el origen y el destino, en ese orden, y el saldo. Si algo falla, no mueve nada.
- `saldos`: muestra cada cuenta con su saldo, en orden alfabético.

Las órdenes que funcionan muestran `Cuenta de nombre abierta con $monto`, `nombre depositó $monto`, `nombre giró $monto` y `origen transfirió $monto a destino`. Cada orden rechazada muestra `Rechazada: ` y el mensaje de su excepción. Al final, muestra cuántas fueron rechazadas.

Con esta entrada:

```text
abrir Ana 50000
abrir Luis 20000
transferir Ana Luis 15000
transferir Luis Pedro 1000
transferir Luis Ana 40000
depositar Pedro 500
abrir Ana 100
girar Ana -3000
girar Luis 35000
saldos
```

la salida es:

```output
Cuenta de Ana abierta con $50000
Cuenta de Luis abierta con $20000
Ana transfirió $15000 a Luis
Rechazada: no existe la cuenta Pedro
Rechazada: Luis no tiene $40000 (tiene $35000)
Rechazada: no existe la cuenta Pedro
Rechazada: la cuenta Ana ya existe
Rechazada: monto inválido: -3000
Luis giró $35000
Ana: $35000
Luis: $0
Rechazadas: 5
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;

class BancoException extends Exception {
    public BancoException(String mensaje) {
        super(mensaje);
    }
}

class MontoInvalidoException extends BancoException {
    public MontoInvalidoException(int monto) {
        super("monto inválido: " + monto);
    }
}

class CuentaInexistenteException extends BancoException {
    public CuentaInexistenteException(String nombre) {
        super("no existe la cuenta " + nombre);
    }
}

class CuentaDuplicadaException extends BancoException {
    public CuentaDuplicadaException(String nombre) {
        super("la cuenta " + nombre + " ya existe");
    }
}

class SaldoInsuficienteException extends BancoException {
    public SaldoInsuficienteException(String nombre, int monto, int saldo) {
        super(nombre + " no tiene $" + monto + " (tiene $" + saldo + ")");
    }
}

class Banco {
    private TreeMap<String, Integer> saldos = new TreeMap<>();

    private int saldoDe(String nombre) throws CuentaInexistenteException {
        if (!saldos.containsKey(nombre)) {
            throw new CuentaInexistenteException(nombre);
        }
        return saldos.get(nombre);
    }

    private void revisarMonto(int monto) throws MontoInvalidoException {
        if (monto <= 0) {
            throw new MontoInvalidoException(monto);
        }
    }

    public void abrir(String nombre, int monto) throws BancoException {
        if (monto < 0) {
            throw new MontoInvalidoException(monto);
        }
        if (saldos.containsKey(nombre)) {
            throw new CuentaDuplicadaException(nombre);
        }
        saldos.put(nombre, monto);
    }

    public void depositar(String nombre, int monto) throws BancoException {
        revisarMonto(monto);
        saldos.put(nombre, saldoDe(nombre) + monto);
    }

    public void girar(String nombre, int monto) throws BancoException {
        revisarMonto(monto);
        int saldo = saldoDe(nombre);
        if (monto > saldo) {
            throw new SaldoInsuficienteException(nombre, monto, saldo);
        }
        saldos.put(nombre, saldo - monto);
    }

    public void transferir(String origen, String destino, int monto) throws BancoException {
        revisarMonto(monto);
        int saldoOrigen = saldoDe(origen);
        saldoDe(destino);
        if (monto > saldoOrigen) {
            throw new SaldoInsuficienteException(origen, monto, saldoOrigen);
        }
        saldos.put(origen, saldoOrigen - monto);
        saldos.put(destino, saldos.get(destino) + monto);
    }

    public void mostrar() {
        for (String nombre : saldos.keySet()) {
            System.out.println(nombre + ": $" + saldos.get(nombre));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Banco banco = new Banco();
        int rechazadas = 0;
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("saldos")) {
                    banco.mostrar();
                } else if (orden.equals("transferir")) {
                    String origen = sc.next();
                    String destino = sc.next();
                    int monto = sc.nextInt();
                    banco.transferir(origen, destino, monto);
                    System.out.println(origen + " transfirió $" + monto + " a " + destino);
                } else {
                    String nombre = sc.next();
                    int monto = sc.nextInt();
                    if (orden.equals("abrir")) {
                        banco.abrir(nombre, monto);
                        System.out.println("Cuenta de " + nombre + " abierta con $" + monto);
                    } else if (orden.equals("depositar")) {
                        banco.depositar(nombre, monto);
                        System.out.println(nombre + " depositó $" + monto);
                    } else {
                        banco.girar(nombre, monto);
                        System.out.println(nombre + " giró $" + monto);
                    }
                }
            } catch (BancoException e) {
                System.out.println("Rechazada: " + e.getMessage());
                rechazadas++;
            }
        }
        System.out.println("Rechazadas: " + rechazadas);
    }
}
```

<!-- explicacion -->
Como las cuatro excepciones heredan de `BancoException`, un solo `catch` las atrapa a todas, y los métodos pueden declarar `throws BancoException` aunque lancen cualquiera de ellas. Si más adelante alguna necesitara un trato especial, bastaría con agregar su propio `catch` antes del general. En `transferir`, `saldoDe(destino)` se llama solo para revisar que la cuenta exista: todas las revisiones ocurren antes del primer `put`, y por eso una transferencia rechazada no deja el dinero a medio camino.

<!-- pasos -->
1. La clase base recibe un mensaje y se lo pasa a su superclase. Las otras cuatro la extienden y arman el suyo.
2. El banco guarda los saldos en un mapa ordenado por nombre.
3. Escribe dos ayudas: una revisa el monto, y la otra entrega el saldo de una cuenta o lanza que no existe.
4. Cada operación revisa todo primero, y recién al final cambia los saldos.
5. El programa atrapa la clase base: así, un solo catch sirve para las cuatro.

<!-- ojo -->
Al abrir una cuenta se permite el monto cero. En las demás operaciones, no.

<!-- pregunta -->
```quiz
question: Zoe no tiene cuenta. ¿Qué error da «transferir Ana Zoe -10»?
options:
  - "monto inválido: -10"
  - no existe la cuenta Zoe
  - Ana no tiene $-10
answer: 0
explain: El monto se revisa antes que las cuentas.
```
