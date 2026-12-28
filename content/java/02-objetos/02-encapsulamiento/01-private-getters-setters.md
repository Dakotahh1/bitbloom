---
title: private, getters y setters
minutes: 15
---

Con la cuenta bancaria del tema anterior, cualquier parte del programa puede escribir `cuenta.saldo = -1000000;` y nadie lo impide. En un programa chico parece exagerado preocuparse, pero en uno de miles de líneas, escrito por varias personas, ese tipo de cambio es justo el error que cuesta días encontrar.

**Encapsular** es esconder los datos de un objeto y dejar que se cambien solo a través de sus métodos, que se encargan de que el objeto siempre quede en un estado válido.

```java run
class Cuenta {
    private String titular;
    private int saldo;

    public Cuenta(String titular) {
        this.titular = titular;
    }

    public int getSaldo() {
        return saldo;
    }

    public String getTitular() {
        return titular;
    }

    public boolean depositar(int monto) {
        if (monto <= 0) {
            return false;
        }
        saldo += monto;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ana");
        c.depositar(5000);
        c.depositar(-300);
        System.out.println(c.getTitular() + ": $" + c.getSaldo());
    }
}
```

```output
Ana: $5000
```

## Modificadores de acceso

| Modificador | Quién puede usarlo |
| --- | --- |
| `private` | solo el código de la misma clase |
| sin modificador | las clases del mismo paquete; es lo que usaste hasta ahora |
| `public` | cualquier clase |

Si desde `main` escribes `c.saldo = 100;`, el programa no compila y javac dice que `saldo` tiene acceso privado en `Cuenta`. Ese error es la idea: el compilador protege los datos por ti.

La costumbre en Java es: atributos `private`, y `public` los métodos que forman parte de lo que la clase ofrece. Hay un cuarto modificador, `protected`, que vas a ver con la herencia.

```pip
idea: Los atributos van `private` y lo que la clase ofrece va `public`. Así nadie puede dejar el objeto en un estado imposible.
question: Si saldo es private, ¿quién puede escribir saldo = 0;?
options:
  - Solo el código de la clase Cuenta
  - También main
  - Nadie
answer: 0
explain: private lo cierra hacia afuera. Dentro de la clase se usa como siempre.
```

## Getters y setters

Un **getter** entrega el valor de un atributo y un **setter** lo cambia. Se nombran con `get` o `set` y el nombre del atributo; para un `boolean`, el getter suele empezar con `is`, como `isActivo()`.

```java
public double getPrecio() {
    return precio;
}

public void setPrecio(double precio) {
    if (precio > 0) {
        this.precio = precio;
    }
}
```

La ventaja sobre un atributo público es que el setter puede revisar el dato antes de guardarlo. Aquí, un precio negativo se ignora. También podría devolver un `boolean` para avisar si lo aceptó, como `depositar`.

## No todo atributo necesita getter y setter

Escribir un getter y un setter para cada atributo por costumbre deshace el encapsulamiento. Piensa qué tiene sentido:

- El saldo de una cuenta se consulta, pero solo cambia con `depositar` y `girar`. Tiene getter y no setter.
- Una contraseña se puede revisar o cambiar con métodos que pidan la actual, pero nunca debería tener un getter.
- El RUT de una persona no cambia nunca. Se recibe en el constructor y se marca `final`.

```java
class Persona {
    private final String rut;
    private String nombre;

    public Persona(String rut, String nombre) {
        this.rut = rut;
        this.nombre = nombre;
    }
}
```

Un atributo `final` se asigna una sola vez, en su declaración o en el constructor. Si después intentas cambiarlo, el programa no compila.

```pip
idea: Un setter no es obligatorio. Escríbelo solo si tiene sentido cambiar ese dato desde afuera.
question: Un reloj cuenta los pasos del día. ¿Qué debería ofrecer hacia afuera?
options:
  - Un getter
  - Un setter
  - Los dos
answer: 0
explain: Los pasos se consultan, pero solo el reloj los aumenta.
```

```quiz
question: Una clase Termometro tiene private double celsius;. Desde main, ¿cómo se lee la temperatura de t?
options:
  - t.celsius
  - t.getCelsius(), si la clase tiene ese método
  - Termometro.celsius
  - No se puede leer de ninguna forma
answer: 1
explain: Un atributo private solo se usa dentro de su clase. Desde afuera se llega a él por los métodos públicos que la clase decida ofrecer, como un getter.
```
