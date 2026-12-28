---
title: Cuenta bancaria
difficulty: facil
minutes: 8
tags:
  - constructores
  - métodos
summary: Completa una cuenta que acepta depósitos y giros.
hints:
  - El constructor recibe el titular y deja el saldo en 0.
  - text: girar revisa si el monto es mayor que el saldo. Si lo es, devuelve false sin tocar nada; si no, descuenta y devuelve true.
    after: 2
tests:
  - in: |-
      Ana Rojas
      depositar 5000
      girar 2000
      girar 9000
      fin
    out: |
      Depósito de $5000
      Giro de $2000
      Saldo insuficiente para girar $9000
      Saldo de Ana Rojas: $3000
  - in: |-
      Luis
      fin
    out: |
      Saldo de Luis: $0
  - in: |-
      Pip
      girar 1
      depositar 100
      girar 100
      depositar 30
      fin
    hidden: true
    out: |
      Saldo insuficiente para girar $1
      Depósito de $100
      Giro de $100
      Depósito de $30
      Saldo de Pip: $30
---

El `main` ya está escrito. Completa la clase `Cuenta` con:

- los atributos `String titular` e `int saldo`;
- un constructor que reciba el titular y deje el saldo en 0;
- `void depositar(int monto)`, que suma el monto al saldo;
- `boolean girar(int monto)`, que descuenta el monto y devuelve `true`, o devuelve `false` sin descontar nada si no alcanza el saldo.

Con esta entrada:

```text
Ana Rojas
depositar 5000
girar 2000
girar 9000
fin
```

la salida es:

```output
Depósito de $5000
Giro de $2000
Saldo insuficiente para girar $9000
Saldo de Ana Rojas: $3000
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Cuenta {
    // Atributos, constructor, depositar y girar.
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cuenta c = new Cuenta(sc.nextLine());
        String op = sc.next();
        while (!op.equals("fin")) {
            int monto = sc.nextInt();
            if (op.equals("depositar")) {
                c.depositar(monto);
                System.out.println("Depósito de $" + monto);
            } else if (c.girar(monto)) {
                System.out.println("Giro de $" + monto);
            } else {
                System.out.println("Saldo insuficiente para girar $" + monto);
            }
            op = sc.next();
        }
        System.out.println("Saldo de " + c.titular + ": $" + c.saldo);
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Cuenta {
    String titular;
    int saldo;

    Cuenta(String titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    void depositar(int monto) {
        saldo += monto;
    }

    boolean girar(int monto) {
        if (monto > saldo) {
            return false;
        }
        saldo -= monto;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cuenta c = new Cuenta(sc.nextLine());
        String op = sc.next();
        while (!op.equals("fin")) {
            int monto = sc.nextInt();
            if (op.equals("depositar")) {
                c.depositar(monto);
                System.out.println("Depósito de $" + monto);
            } else if (c.girar(monto)) {
                System.out.println("Giro de $" + monto);
            } else {
                System.out.println("Saldo insuficiente para girar $" + monto);
            }
            op = sc.next();
        }
        System.out.println("Saldo de " + c.titular + ": $" + c.saldo);
    }
}
```

<!-- explicacion -->
`girar` devuelve un `boolean` para que quien la llama sepa si funcionó, sin que la cuenta tenga que mostrar mensajes. Así la clase solo se ocupa del saldo y el `main` decide qué decirle al usuario: una separación que vas a usar en todo el ramo. La línea `this.saldo = 0;` no es obligatoria, porque un atributo `int` ya parte en 0, pero deja clara la intención.

<!-- pasos -->
1. En el constructor, guarda el titular y deja el saldo en cero.
2. Depositar solo suma el monto al saldo.
3. Girar revisa primero si alcanza. Si no alcanza, responde que no y termina ahí.
4. Si alcanza, descuenta el monto y responde que sí.

<!-- ojo -->
Girar justo todo el saldo está permitido.

<!-- pregunta -->
```quiz
question: Hay $3000 en la cuenta e intentas girar $9000. ¿Cuánto queda?
options:
  - "$0"
  - "-$6000"
  - "$3000"
answer: 2
explain: El giro se rechaza y el saldo no cambia.
```
