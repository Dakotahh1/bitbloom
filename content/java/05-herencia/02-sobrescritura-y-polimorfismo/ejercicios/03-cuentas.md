---
title: Cuentas de ahorro y corrientes
difficulty: media
minutes: 15
tags:
  - sobrescritura
  - protected
summary: Dos tipos de cuenta que giran con reglas distintas.
hints:
  - Cuenta tiene un saldo protected y un girar que no permite quedar en negativo. CuentaCorriente sobrescribe girar para permitir un sobregiro.
  - text: CuentaAhorro agrega aplicarInteres(int porcentaje), que suma saldo * porcentaje / 100, con división entera.
    after: 2
  - text: Guarda las cuentas en un mapa de nombre a Cuenta. Para aplicar interés, revisa con instanceof si la cuenta es de ahorro.
    after: 3
tests:
  - in: |-
      ahorro ana 100000
      corriente luis 50000 30000
      girar ana 120000
      girar luis 70000
      girar luis 20000
      interes ana 2
      interes luis 2
      saldo ana
      saldo luis
      fin
    out: |
      Fondos insuficientes para ana
      Giro de 70000 a luis
      Fondos insuficientes para luis
      ana: $102000
      luis no es cuenta de ahorro
      ana: $102000
      luis: $-20000
  - in: |-
      corriente pip 0 1000
      girar pip 1000
      saldo pip
      girar pip 1
      fin
    out: |
      Giro de 1000 a pip
      pip: $-1000
      Fondos insuficientes para pip
  - in: |-
      ahorro a 999
      interes a 10
      saldo a
      girar a 1098
      saldo a
      fin
    hidden: true
    out: |
      a: $1098
      a: $1098
      Giro de 1098 a a
      a: $0
---

Escribe una clase `Cuenta` con titular y saldo, y dos subclases:

- `CuentaAhorro`: no puede girar más que su saldo, y tiene un método `aplicarInteres(int porcentaje)` que suma ese porcentaje del saldo, con división entera.
- `CuentaCorriente`: tiene un sobregiro autorizado y puede girar mientras el saldo no baje de menos el sobregiro.

Lee órdenes hasta `fin`:

- `ahorro nombre saldo` y `corriente nombre saldo sobregiro` crean cuentas.
- `girar nombre monto`: muestra `Giro de monto a nombre` o `Fondos insuficientes para nombre`.
- `interes nombre porcentaje`: aplica el interés y muestra el saldo nuevo como `nombre: $saldo`, o `nombre no es cuenta de ahorro`.
- `saldo nombre`: muestra `nombre: $saldo`.

Con esta entrada:

```text
ahorro ana 100000
corriente luis 50000 30000
girar ana 120000
girar luis 70000
girar luis 20000
interes ana 2
interes luis 2
saldo ana
saldo luis
fin
```

la salida es:

```output
Fondos insuficientes para ana
Giro de 70000 a luis
Fondos insuficientes para luis
ana: $102000
luis no es cuenta de ahorro
ana: $102000
luis: $-20000
```

<!-- plantilla -->
```java
import java.util.HashMap;
import java.util.Scanner;

class Cuenta {

}

class CuentaAhorro {

}

class CuentaCorriente {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.HashMap;
import java.util.Scanner;

class Cuenta {
    private String titular;
    protected int saldo;

    public Cuenta(String titular, int saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public boolean girar(int monto) {
        if (monto > saldo) {
            return false;
        }
        saldo -= monto;
        return true;
    }

    @Override
    public String toString() {
        return titular + ": $" + saldo;
    }
}

class CuentaAhorro extends Cuenta {
    public CuentaAhorro(String titular, int saldo) {
        super(titular, saldo);
    }

    public void aplicarInteres(int porcentaje) {
        saldo += saldo * porcentaje / 100;
    }
}

class CuentaCorriente extends Cuenta {
    private int sobregiro;

    public CuentaCorriente(String titular, int saldo, int sobregiro) {
        super(titular, saldo);
        this.sobregiro = sobregiro;
    }

    @Override
    public boolean girar(int monto) {
        if (saldo - monto < -sobregiro) {
            return false;
        }
        saldo -= monto;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HashMap<String, Cuenta> cuentas = new HashMap<>();
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String nombre = sc.next();
            if (orden.equals("ahorro")) {
                cuentas.put(nombre, new CuentaAhorro(nombre, sc.nextInt()));
            } else if (orden.equals("corriente")) {
                cuentas.put(nombre, new CuentaCorriente(nombre, sc.nextInt(), sc.nextInt()));
            } else if (orden.equals("girar")) {
                int monto = sc.nextInt();
                if (cuentas.get(nombre).girar(monto)) {
                    System.out.println("Giro de " + monto + " a " + nombre);
                } else {
                    System.out.println("Fondos insuficientes para " + nombre);
                }
            } else if (orden.equals("interes")) {
                int porcentaje = sc.nextInt();
                if (cuentas.get(nombre) instanceof CuentaAhorro ahorro) {
                    ahorro.aplicarInteres(porcentaje);
                    System.out.println(ahorro);
                } else {
                    System.out.println(nombre + " no es cuenta de ahorro");
                }
            } else {
                System.out.println(cuentas.get(nombre));
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
El `main` llama a `girar` sin saber qué cuenta es, y cada una aplica su regla: eso es polimorfismo. El interés, en cambio, solo existe en las de ahorro, y por eso hay que preguntar con `instanceof` antes de usarlo. `saldo` es `protected` para que las subclases lo cambien; como alternativa, `Cuenta` podría ofrecerles un método protegido para hacerlo.

<!-- pasos -->
1. La cuenta guarda titular y saldo, y sabe mostrarse.
2. La de ahorro gira solo si el saldo alcanza, y agrega el método del interés.
3. La corriente guarda su sobregiro. Gira si el saldo que quedaría no baja de menos ese número.
4. Girar responde si se pudo, y el programa elige el mensaje.
5. Para el interés, pregunta si es una cuenta de ahorro y recién ahí conviértela.

<!-- ojo -->
El porcentaje se calcula con división entera: multiplica antes de dividir.
