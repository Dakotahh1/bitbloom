---
title: Interfaces y lambdas
minutes: 20
---

Una factura, una cuota de un crédito y una multa no tienen nada en común como objetos: no tiene sentido que hereden de una misma clase. Pero las tres se pueden pagar, y un programa de pagos quiere tratarlas igual. Para eso existe la **interfaz**: un contrato con los métodos que una clase promete tener.

```java run
import java.util.ArrayList;

interface Pagable {
    int monto();

    default String detalle() {
        return "Pagar $" + monto();
    }
}

class Factura implements Pagable {
    private int neto;

    public Factura(int neto) {
        this.neto = neto;
    }

    @Override
    public int monto() {
        return neto + neto * 19 / 100;
    }
}

class Multa implements Pagable {
    private int valor;

    public Multa(int valor) {
        this.valor = valor;
    }

    @Override
    public int monto() {
        return valor;
    }

    @Override
    public String detalle() {
        return "Multa: pagar $" + valor + " antes de 30 días";
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Pagable> pendientes = new ArrayList<>();
        pendientes.add(new Factura(10000));
        pendientes.add(new Multa(35000));
        int total = 0;
        for (Pagable p : pendientes) {
            System.out.println(p.detalle());
            total += p.monto();
        }
        System.out.println("Total: $" + total);
    }
}
```

```output
Pagar $11900
Multa: pagar $35000 antes de 30 días
Total: $46900
```

- Los métodos de una interfaz son públicos y abstractos sin decirlo: `int monto();` no lleva cuerpo.
- `implements Pagable` es la promesa. Si la clase no escribe `monto()`, no compila.
- Una interfaz se usa como tipo, igual que una superclase: la lista de `Pagable` acepta cualquier cosa que se pueda pagar, y el polimorfismo funciona igual.
- Un método `default` sí tiene cuerpo: es lo que reciben las clases que no lo sobrescriben. `Factura` usa el `detalle` por defecto y `Multa` escribe el suyo.

```pip
idea: "Una interfaz es una promesa: quien la implementa tiene esos métodos, y se puede tratar igual que los demás."
question: Escribes una clase Arriendo que implementa Pagable, solo con monto(). ¿Qué hace su detalle()?
options:
  - No compila, porque falta
  - Usa el de la interfaz
  - Entrega null
answer: 1
explain: "detalle es default: tiene cuerpo, y lo reciben las que no lo escriben."
```

## Varias interfaces

Una clase hereda de una sola clase, pero puede implementar todas las interfaces que quiera: `class Cancion implements Reproducible, Descargable`. Cada interfaz describe una capacidad, y un objeto puede tener varias.

## Interfaces de Java

- `List` y `Map` son interfaces, y `ArrayList`, `HashMap` y `TreeMap` las implementan. Al declarar `List<String> nombres = new ArrayList<>();`, el resto del programa solo depende de lo que puede hacer una lista; cambiar a otra implementación es tocar una línea.
- `Comparable<T>` es una interfaz con un solo método, `compareTo`, que dice en qué orden van los objetos de una clase. La vas a implementar en el último tema de este módulo, para ordenar listas de objetos.

## Lambdas

Una interfaz con un solo método abstracto se llama **funcional**, y se puede implementar con una lambda en vez de escribir una clase. Java trae varias, como `Comparator`, que vas a usar para ordenar, y también puedes crear las tuyas:

```java run
interface Operacion {
    int aplicar(int a, int b);
}

public class Main {
    static void mostrar(String nombre, Operacion op) {
        System.out.println(nombre + ": " + op.aplicar(12, 4));
    }

    public static void main(String[] args) {
        Operacion suma = (a, b) -> a + b;
        Operacion maximo = (a, b) -> Math.max(a, b);
        mostrar("Suma", suma);
        mostrar("Máximo", maximo);
        mostrar("Resta", (a, b) -> a - b);
    }
}
```

```output
Suma: 16
Máximo: 12
Resta: 8
```

La lambda `(a, b) -> a + b` es un objeto que implementa `Operacion`: su método `aplicar` devuelve `a + b`. Java deduce los tipos de `a` y `b` a partir de la interfaz. Así se pueden guardar comportamientos en variables y pasarlos a métodos, que es justo lo que vas a hacer con los comparadores.

```pip
idea: Una lambda es una forma corta de implementar una interfaz que tiene un solo método.
question: Operacion medio = (a, b) -> (a + b) / 2;. ¿Qué entrega medio.aplicar(4, 8)?
options:
  - "4"
  - "6"
  - "12"
answer: 1
explain: aplicar calcula lo que está después de la flecha, con a en 4 y b en 8.
```

## En un diagrama

Una interfaz lleva `«interfaz»` sobre su nombre. Las clases que la implementan se unen a ella con una línea punteada y la misma punta de la herencia:

```uml
interface Pagable
  + monto(): int
  + detalle(): String

class Factura
  - neto: int
  + monto(): int

class Multa
  - valor: int
  + monto(): int
  + detalle(): String

Pagable <|.. Factura
Pagable <|.. Multa
```

`Multa` también escribe su propio `detalle`, así que lo muestra; `Factura` usa el `default` de la interfaz. Cuando una clase hereda de otra e implementa una interfaz, el diagrama tiene las dos líneas: la continua hacia la superclase y la punteada hacia la interfaz. Si se cruzan demasiado, se suele dibujar la interfaz aparte, con las clases que la implementan en cajas solo con su nombre.

## ¿Clase abstracta o interfaz?

| | Clase abstracta | Interfaz |
| --- | --- | --- |
| Relación | "es un": un círculo es una figura | "puede": una factura se puede pagar |
| Atributos | sí, de cada objeto | solo constantes |
| Constructores | sí | no |
| Cuántas | se hereda de una sola | se implementan varias |

Cuando dudes, empieza por una interfaz: es más flexible, porque no ocupa el único `extends` de la clase.

```pip
idea: Si comparten atributos y código, clase abstracta. Si solo comparten lo que saben hacer, interfaz.
```

```quiz
question: ¿Cuál de estas declaraciones compila, si Reproducible y Descargable son interfaces y Archivo es una clase?
options:
  - class Cancion extends Reproducible, Descargable
  - class Cancion implements Archivo
  - class Cancion extends Archivo implements Reproducible, Descargable
  - class Cancion implements Reproducible extends Archivo
answer: 2
explain: Una clase extiende como máximo una clase e implementa las interfaces que quiera, y el extends va antes del implements.
```
