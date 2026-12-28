---
title: Lanzar excepciones y crear las tuyas
minutes: 20
---

Tus métodos también pueden avisar que algo salió mal. La instrucción `throw` lanza una excepción, igual que lo hace `parseInt`:

```java run
class Producto {
    private String nombre;
    private int precio;

    public Producto(String nombre, int precio) {
        if (precio < 0) {
            throw new IllegalArgumentException("precio negativo: " + precio);
        }
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return nombre + " $" + precio;
    }
}

public class Main {
    public static void main(String[] args) {
        try {
            Producto p = new Producto("Cuaderno", 1990);
            System.out.println("Creado: " + p);
            Producto q = new Producto("Lápiz", -350);
            System.out.println("Creado: " + q);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

```output
Creado: Cuaderno $1990
Error: precio negativo: -350
```

`throw` termina el método en ese punto, y la excepción sube hasta el primer `catch` que la atrape. Así, un `Producto` con precio negativo nunca llega a existir: el constructor protege a la clase de datos imposibles. `IllegalArgumentException` es la excepción indicada cuando un parámetro no tiene sentido.

```pip
idea: throw corta el método y avisa. Así, un objeto con datos imposibles nunca llega a existir.
question: En Producto q = new Producto("Lápiz", -350);, ¿qué queda guardado en q?
options:
  - Un producto con precio 0
  - "null"
  - Nada, el programa ya salió de ahí
answer: 2
explain: La excepción salta al catch antes de que se guarde algo en q.
```

## Excepciones obligatorias

Las subclases de `RuntimeException` se pueden atrapar o no: el compilador no insiste. Las demás subclases de `Exception`, como `IOException`, son **obligatorias**: si un método puede lanzar una, tiene que avisarlo con `throws` en su firma, y quien lo llama tiene que atraparla o avisarlo a su vez. Si no, el programa no compila.

| | De `RuntimeException` | De `Exception` |
| --- | --- | --- |
| Ejemplos | `NumberFormatException`, `IllegalArgumentException` | `IOException`, `FileNotFoundException` |
| ¿Obligan a atraparlas? | no | sí, o a declararlas con `throws` |
| Suelen indicar | datos malos o un error del programa | algo externo que puede fallar |

## Tus propias excepciones

Una excepción propia es una clase que extiende `Exception`, o `RuntimeException` si no quieres que sea obligatoria. Su constructor le pasa el mensaje a `super`, y puede guardar datos extra:

```java run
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

    public Cuenta(int saldo) {
        this.saldo = saldo;
    }

    public void girar(int monto) throws SaldoInsuficienteException {
        if (monto > saldo) {
            throw new SaldoInsuficienteException(monto - saldo);
        }
        saldo -= monto;
    }

    public int getSaldo() {
        return saldo;
    }
}

public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta(20000);
        int[] giros = {5000, 30000, 15000};
        for (int g : giros) {
            try {
                c.girar(g);
                System.out.println("Giro de $" + g + ", quedan $" + c.getSaldo());
            } catch (SaldoInsuficienteException e) {
                System.out.println("Giro de $" + g + " rechazado: " + e.getMessage());
            }
        }
    }
}
```

```output
Giro de $5000, quedan $15000
Giro de $30000 rechazado: faltan $15000
Giro de $15000, quedan $0
```

- `throws SaldoInsuficienteException` en la firma de `girar` avisa que puede fallar. Como la excepción extiende `Exception`, `main` tiene que atraparla; si borras el `try`, no compila.
- El nombre de una excepción propia suele terminar en `Exception` y decir qué pasó.
- Quien la atrapa puede pedirle sus datos: `e.getFaltante()` entrega el número, sin tener que leerlo del texto.

```pip
idea: throw lanza la excepción. throws, en la firma, avisa que el método podría lanzarla.
question: girar tiene throws SaldoInsuficienteException en su firma. ¿Qué quiere decir?
options:
  - Que siempre falla
  - Que puede fallar, y quien lo llama tiene que decidir qué hacer
  - Que él mismo atrapa ese error
answer: 1
explain: Es un aviso para los demás, y el compilador revisa que lo tomen en cuenta.
```

## Traducir una excepción

A veces un método atrapa una excepción de bajo nivel y lanza otra que dice más en el idioma del problema. El método de abajo convierte el `NumberFormatException` de `parseInt` en una excepción propia, con un mensaje claro:

```java run
class DatoInvalidoException extends Exception {
    public DatoInvalidoException(String mensaje) {
        super(mensaje);
    }
}

public class Main {
    static int leerCantidad(String texto) throws DatoInvalidoException {
        int n;
        try {
            n = Integer.parseInt(texto);
        } catch (NumberFormatException e) {
            throw new DatoInvalidoException(texto + " no es una cantidad");
        }
        if (n <= 0) {
            throw new DatoInvalidoException("la cantidad debe ser positiva: " + n);
        }
        return n;
    }

    public static void main(String[] args) {
        String[] pedidos = {"3", "tres", "-1", "12"};
        for (String p : pedidos) {
            try {
                System.out.println("Cantidad: " + leerCantidad(p));
            } catch (DatoInvalidoException e) {
                System.out.println("Rechazado: " + e.getMessage());
            }
        }
    }
}
```

```output
Cantidad: 3
Rechazado: tres no es una cantidad
Rechazado: la cantidad debe ser positiva: -1
Cantidad: 12
```

Quien llama a `leerCantidad` solo tiene que conocer `DatoInvalidoException`, y no los detalles de cómo se convierte el texto.

## Buenas costumbres

- Nunca dejes un `catch` vacío: el error desaparece sin aviso y después nadie sabe por qué el programa hace cosas raras.
- Escribe mensajes que digan qué dato falló y por qué.
- Atrapa la excepción donde puedas hacer algo útil con ella, aunque sea varios métodos más arriba de donde se lanzó.

```quiz
question: El método guardar() tiene throws IOException en su firma. main lo llama sin try y sin throws. ¿Qué pasa?
options:
  - Compila, y si guardar falla, el programa se detiene
  - No compila
  - Compila, y si guardar falla, la excepción se ignora
  - Compila con una advertencia
answer: 1
explain: IOException no es subclase de RuntimeException, así que es obligatoria. main tiene que atraparla con try y catch, o declarar throws IOException.
```
