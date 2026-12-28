---
title: Cajero automático
difficulty: media
minutes: 20
tags:
  - capas
  - excepciones propias
  - archivos
summary: Un cajero con clave, giros con reglas y un registro de movimientos.
hints:
  - Lee el PIN y el saldo de cuenta.txt. Después compara cada intento con el PIN, hasta acertar o fallar tres veces.
  - text: 'Una clase Cajero con girar y depositar que lanzan CajeroException. En girar, revisa en orden: múltiplo de 5000, máximo y saldo.'
    after: 2
  - text: Guarda cada movimiento exitoso en una lista y escribe los dos archivos al final, solo si la tarjeta no se bloqueó.
    after: 3
tests:
  - in: |-
      1111
      4321
      saldo
      giro 20000
      giro 12000
      giro 250000
      giro 135000
      deposito 5000
      deposito -10
      giro 135000
      saldo
      salir
    files:
      cuenta.txt: |
        4321 150000
    expectedFiles:
      cuenta.txt: |
        4321 0
      movimientos.txt: |
        giro 20000
        deposito 5000
        giro 135000
    out: |
      PIN incorrecto
      Bienvenido
      Saldo: $150000
      Giro de $20000. Saldo: $130000
      Error: solo se giran múltiplos de $5000
      Error: el máximo por giro es $200000
      Error: saldo insuficiente
      Depósito de $5000. Saldo: $135000
      Error: el monto debe ser positivo
      Giro de $135000. Saldo: $0
      Saldo: $0
      Hasta pronto
  - in: |-
      1
      2
      3
      4321
      saldo
    files:
      cuenta.txt: |
        4321 150000
    out: |
      PIN incorrecto
      PIN incorrecto
      PIN incorrecto
      Tarjeta bloqueada
  - in: |-
      9999
      deposito 1000
      giro 5000
      giro 200000
      saldo
    files:
      cuenta.txt: |
        9999 300000
    expectedFiles:
      cuenta.txt: |
        9999 96000
      movimientos.txt: |
        deposito 1000
        giro 5000
        giro 200000
    hidden: true
    out: |
      Bienvenido
      Depósito de $1000. Saldo: $301000
      Giro de $5000. Saldo: $296000
      Giro de $200000. Saldo: $96000
      Saldo: $96000
---

El archivo `cuenta.txt` tiene el PIN de una tarjeta y el saldo de su cuenta. El cajero primero lee intentos de PIN: si uno es correcto, muestra `Bienvenido`; por cada uno incorrecto, muestra `PIN incorrecto`, y al tercer error muestra además `Tarjeta bloqueada` y termina sin cambiar nada.

Con el PIN correcto, lee órdenes hasta `salir` o hasta que se acabe la entrada:

- `saldo`: muestra `Saldo: $` y el saldo.
- `giro monto`: muestra `Giro de $monto. Saldo: $saldo`. Se rechaza si el monto no es múltiplo de $5000, si supera los $200000 o si no alcanza el saldo, revisando en ese orden.
- `deposito monto`: muestra `Depósito de $monto. Saldo: $saldo`. Se rechaza si el monto no es positivo.

Cada rechazo muestra `Error: ` y uno de estos motivos: `solo se giran múltiplos de $5000`, `el máximo por giro es $200000`, `saldo insuficiente` o `el monto debe ser positivo`. Con `salir`, muestra `Hasta pronto`. Al terminar, guarda el saldo nuevo en `cuenta.txt`, con el mismo formato, y los movimientos exitosos en `movimientos.txt`, uno por línea, como `giro monto` o `deposito monto`.

Con este archivo:

```txt file=cuenta.txt
4321 150000
```

y esta entrada:

```text
1111
4321
saldo
giro 20000
giro 12000
giro 250000
giro 135000
deposito 5000
deposito -10
giro 135000
saldo
salir
```

la salida es:

```output
PIN incorrecto
Bienvenido
Saldo: $150000
Giro de $20000. Saldo: $130000
Error: solo se giran múltiplos de $5000
Error: el máximo por giro es $200000
Error: saldo insuficiente
Depósito de $5000. Saldo: $135000
Error: el monto debe ser positivo
Giro de $135000. Saldo: $0
Saldo: $0
Hasta pronto
```

`cuenta.txt` queda con `4321 0`, y `movimientos.txt` así:

```text
giro 20000
deposito 5000
giro 135000
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Scanner;

class CajeroException extends Exception {
    public CajeroException(String mensaje) {
        super(mensaje);
    }
}

class Cajero {
    private int saldo;
    private ArrayList<String> movimientos = new ArrayList<>();

    public Cajero(int saldo) {
        this.saldo = saldo;
    }

    public int getSaldo() {
        return saldo;
    }

    public ArrayList<String> getMovimientos() {
        return new ArrayList<>(movimientos);
    }

    public void girar(int monto) throws CajeroException {
        if (monto <= 0 || monto % 5000 != 0) {
            throw new CajeroException("solo se giran múltiplos de $5000");
        }
        if (monto > 200000) {
            throw new CajeroException("el máximo por giro es $200000");
        }
        if (monto > saldo) {
            throw new CajeroException("saldo insuficiente");
        }
        saldo -= monto;
        movimientos.add("giro " + monto);
    }

    public void depositar(int monto) throws CajeroException {
        if (monto <= 0) {
            throw new CajeroException("el monto debe ser positivo");
        }
        saldo += monto;
        movimientos.add("deposito " + monto);
    }
}

public class Main {
    public static void main(String[] args) {
        String pin;
        int saldoInicial;
        try (Scanner archivo = new Scanner(new File("cuenta.txt"))) {
            pin = archivo.next();
            saldoInicial = archivo.nextInt();
        } catch (FileNotFoundException e) {
            System.out.println("No existe cuenta.txt");
            return;
        }
        Scanner sc = new Scanner(System.in);
        int errores = 0;
        boolean dentro = false;
        while (!dentro && errores < 3 && sc.hasNext()) {
            if (sc.next().equals(pin)) {
                dentro = true;
                System.out.println("Bienvenido");
            } else {
                errores++;
                System.out.println("PIN incorrecto");
            }
        }
        if (!dentro) {
            if (errores == 3) {
                System.out.println("Tarjeta bloqueada");
            }
            return;
        }
        Cajero cajero = new Cajero(saldoInicial);
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("salir")) {
                System.out.println("Hasta pronto");
                break;
            }
            if (orden.equals("saldo")) {
                System.out.println("Saldo: $" + cajero.getSaldo());
                continue;
            }
            int monto = sc.nextInt();
            try {
                if (orden.equals("giro")) {
                    cajero.girar(monto);
                    System.out.println("Giro de $" + monto + ". Saldo: $" + cajero.getSaldo());
                } else {
                    cajero.depositar(monto);
                    System.out.println("Depósito de $" + monto + ". Saldo: $" + cajero.getSaldo());
                }
            } catch (CajeroException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        try (PrintWriter cuenta = new PrintWriter("cuenta.txt");
                PrintWriter registro = new PrintWriter("movimientos.txt")) {
            cuenta.println(pin + " " + cajero.getSaldo());
            for (String m : cajero.getMovimientos()) {
                registro.println(m);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar los archivos");
        }
    }
}
```

<!-- explicacion -->
El PIN se lee y se compara como texto, porque una clave como `0420` perdería su cero si se convirtiera en número. `Cajero` aplica todas las reglas y anota los movimientos, y `main` solo conversa con el usuario. Los archivos se escriben una sola vez al final: si la tarjeta se bloquea, el `return` termina el programa antes y nada cambia.

Este es el diagrama de clases de la solución:

```uml
class Cajero
  - saldo: int
  - movimientos: ArrayList<String>
  + getSaldo(): int
  + getMovimientos(): ArrayList<String>
  + girar(monto: int)
  + depositar(monto: int)

class Exception
class CajeroException

Cajero ..> CajeroException : lanza
Exception <|-- CajeroException

fila: Exception
fila: Cajero CajeroException
```

<!-- pasos -->
1. La clase guarda el saldo y los movimientos, y cada operación revisa sus reglas antes de cambiar algo.
2. Al girar se revisa en orden: el múltiplo de 5000, el máximo y el saldo.
3. El programa lee del archivo el PIN y el saldo.
4. Después compara los intentos. Al tercer error avisa que se bloqueó y termina.
5. Con el PIN correcto atiende las órdenes, y muestra el motivo de cada rechazo.
6. Al terminar escribe los dos archivos.

<!-- ojo -->
Solo los movimientos que resultaron van a movimientos.txt.

<!-- pregunta -->
```quiz
question: El saldo es $1000 y piden girar $250000. ¿Qué error se muestra?
options:
  - saldo insuficiente
  - el máximo por giro es $200000
  - solo se giran múltiplos de $5000
answer: 1
explain: Es múltiplo de 5000, y el máximo se revisa antes que el saldo.
```
