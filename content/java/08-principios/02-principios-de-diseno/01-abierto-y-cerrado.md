---
title: Abierto y cerrado
minutes: 18
---

Un programa que se usa cambia. Lo que distingue a un buen diseño es **cuánto hay que tocar** cuando llega un cambio.

Esta clase calcula cuánto cobra una heladería por un pedido:

```java
class Caja {
    public int cobrar(Object pedido) {
        if (pedido instanceof Cono) {
            return 900 + 700 * ((Cono) pedido).getSabores();
        } else if (pedido instanceof Paleta) {
            return ((Paleta) pedido).getConChocolate() ? 1800 : 1200;
        }
        return 0;
    }
}
```

Llega una novedad, la malteada. Hay que escribir la clase `Malteada` y además acordarse de agregar un `else if` aquí. Y otro donde se imprime la boleta, y otro donde se descuentan los ingredientes. Si se olvida uno, el programa compila igual y regala malteadas.

## El principio

En 1988, Bertrand Meyer lo resumió así: las clases deberían estar **abiertas para extenderlas y cerradas para modificarlas**. Se conoce como OCP, por *open-closed principle*.

Suena contradictorio, y no lo es: se trata de poder agregar algo nuevo **escribiendo código nuevo**, sin volver a abrir el que ya funciona. Se logra con dos herramientas que ya conoces: la abstracción, que dice qué se puede pedir, y el polimorfismo, que hace que cada objeto responda a su manera.

```java run
import java.util.ArrayList;

interface Helado {
    int precio();
}

class Cono implements Helado {
    private int sabores;

    public Cono(int sabores) {
        this.sabores = sabores;
    }

    @Override
    public int precio() {
        return 900 + 700 * sabores;
    }
}

class Paleta implements Helado {
    private boolean conChocolate;

    public Paleta(boolean conChocolate) {
        this.conChocolate = conChocolate;
    }

    @Override
    public int precio() {
        return conChocolate ? 1800 : 1200;
    }
}

class Caja {
    public int cobrar(ArrayList<Helado> pedido) {
        int total = 0;
        for (Helado h : pedido) {
            total += h.precio();
        }
        return total;
    }
}

// Se agregó después. Nada de lo anterior cambió.
class Malteada implements Helado {
    @Override
    public int precio() {
        return 2900;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Helado> pedido = new ArrayList<>();
        pedido.add(new Cono(2));
        pedido.add(new Paleta(true));
        pedido.add(new Malteada());
        System.out.println("$" + new Caja().cobrar(pedido));
    }
}
```

```output
$7000
```

`Caja` quedó cerrada: no hay motivo para volver a abrirla por un helado nuevo. Y si a una clase nueva se le olvida el `precio`, ahora es el compilador quien reclama.

```pip
idea: Lo que cambia de un caso a otro va en clases nuevas. Lo que siempre es igual queda en la que ya funciona.
question: Ahora también se vende helado al kilo. ¿Qué hay que escribir?
options:
  - Otro else if en Caja
  - Una clase que implemente Helado
  - Una clase que extienda Caja
answer: 1
explain: Caja suma el precio de cualquier Helado, sin saber cuál es.
```

## Cómo se ve cuando falta

El síntoma más claro es que **un cambio se propaga**: tocas una clase y te obliga a tocar otras. Estas son señales de que va a pasar:

- Un `switch` o una cadena de `instanceof` que pregunta de qué tipo es algo para decidir qué hacer.
- El mismo `switch` repetido en más de un lugar.
- Atributos públicos. Cualquiera puede depender de ellos, así que cambiarlos afecta a todos.
- Una clase que hay que modificar cada vez que se agrega algo en otra parte.

```pip
idea: "Una prueba rápida: cuenta cuántas clases abres para agregar un caso. Si son varias, la misma decisión está repartida."
```

## No se puede cerrar todo

Ninguna clase está cerrada para todos los cambios. `Caja` resiste un helado nuevo, pero no un descuento por cantidad. Hay que elegir **qué cambio es probable** y preparar el diseño para ese.

También tiene un costo. Una interfaz para algo que tiene una sola versión, y que nadie espera que cambie, es más código que leer sin ganar nada. Un buen momento para separar es cuando llega el segundo caso: ahí ya se sabe qué varía de verdad.

El `new` tampoco desaparece. En alguna parte hay que elegir la clase concreta, y lo normal es que esa decisión quede en un solo lugar, como `Main` o un método que crea los objetos.

```quiz
question: "¿Qué diseño cumple mejor el principio para un programa que exporta un informe en varios formatos?"
options:
  - "Un método exportar(String formato) con un switch"
  - "Una interfaz Formato con un método escribir, y una clase por formato"
  - "Una clase Informe con exportarTexto, exportarHtml y exportarCsv"
  - Un informe distinto para cada formato, copiando los datos
answer: 1
explain: Con la interfaz, un formato nuevo es una clase nueva. En los otros casos hay que abrir una clase que ya funcionaba, o copiarla.
```

```quiz
question: "«Cerrado para modificar» significa que…"
options:
  - la clase tiene que ser final
  - no se pueden corregir sus errores
  - agregar un caso nuevo no debería obligar a cambiarla
  - sus atributos no cambian de valor
answer: 2
explain: Los errores se corrigen donde estén. El principio habla de las extensiones, que deberían llegar como código nuevo.
```
