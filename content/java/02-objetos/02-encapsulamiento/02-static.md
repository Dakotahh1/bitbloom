---
title: Lo que es de la clase, static
minutes: 15
---

Cada objeto tiene sus propios atributos. Pero a veces un dato no es de ningún objeto en particular, sino de la clase completa. Para eso está `static`.

## Atributos static

Un atributo `static` existe una sola vez y lo comparten todos los objetos. El ejemplo típico es un contador para numerar objetos:

```java run
class Ticket {
    private static int siguiente = 1;
    private final int numero;
    private String cliente;

    public Ticket(String cliente) {
        this.cliente = cliente;
        this.numero = siguiente;
        siguiente++;
    }

    public int getNumero() {
        return numero;
    }

    public static int emitidos() {
        return siguiente - 1;
    }
}

public class Main {
    public static void main(String[] args) {
        Ticket a = new Ticket("Ana");
        Ticket b = new Ticket("Luis");
        Ticket c = new Ticket("Pip");
        System.out.println(a.getNumero() + " " + b.getNumero() + " " + c.getNumero());
        System.out.println("Emitidos: " + Ticket.emitidos());
    }
}
```

```output
1 2 3
Emitidos: 3
```

`numero` es de cada ticket; `siguiente` es uno solo para todos, y cada constructor lo usa y lo aumenta.

```pip
idea: Lo que lleva `static` existe una sola vez y es de la clase. Lo que no lo lleva, lo tiene cada objeto.
question: En una clase Producto, ¿qué convendría que fuera static?
options:
  - El precio
  - El nombre
  - Cuántos productos se han creado
answer: 2
explain: "Esa cuenta no es de un producto en particular: es de todos."
```

## Métodos static

Un método `static` se llama con el nombre de la clase, sin crear objetos: `Ticket.emitidos()`. Así son `Math.sqrt`, `Integer.parseInt` y los métodos que escribiste en el primer módulo.

Como no pertenece a ningún objeto, un método `static` no puede usar atributos que no lo sean: ¿de qué ticket sería ese `numero`? Si lo intentas, javac dice que una variable no estática no se puede usar desde un contexto estático. Es el mismo error que aparece si llamas desde `main` a un método sin `static`, y la razón de por qué `main` es `static`: la máquina virtual lo llama antes de que exista cualquier objeto.

```pip
idea: Un método `static` trabaja sin objeto, así que no tiene atributos propios que mirar.
question: Desde main, que es static, ¿cómo usas un método que no lo es?
options:
  - Escribiendo su nombre
  - Creando un objeto y pidiéndoselo
  - No se puede
answer: 1
explain: Con un objeto a mano escribes su variable, un punto y el método.
```

## Constantes

Un valor fijo que comparte toda la clase se declara `static final`, con el nombre en mayúsculas:

```java run
class Boleta {
    public static final double IVA = 0.19;

    public static long conIva(int neto) {
        return Math.round(neto * (1 + IVA));
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Boleta.IVA);
        System.out.println(Boleta.conIva(10000));
    }
}
```

```output
0.19
11900
```

Como no se puede cambiar, una constante sí puede ser `public` sin romper el encapsulamiento. `Math.PI` es una de ellas.

## ¿Cuándo usar static?

- Si el dato o el método tiene sentido sin un objeto concreto, como un contador, una constante o una función de cálculo, va `static`.
- Si depende de los datos de un objeto, no lleva `static`.

Abusar de `static` hace que el programa vuelva a parecerse a uno de C, con datos globales que todos pueden tocar. Úsalo cuando el dato de verdad es de la clase.

```quiz
question: En la clase Ticket de la lección se crean 5 tickets. ¿Cuántas variables numero y cuántas siguiente existen?
options:
  - 5 numero y 5 siguiente
  - 5 numero y 1 siguiente
  - 1 numero y 1 siguiente
  - 1 numero y 5 siguiente
answer: 1
explain: numero es un atributo de cada objeto, así que hay uno por ticket. siguiente es static y existe una sola vez para toda la clase.
```
