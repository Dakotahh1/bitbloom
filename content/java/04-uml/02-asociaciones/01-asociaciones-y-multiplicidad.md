---
title: Asociaciones y multiplicidad
minutes: 20
---

Una **asociación** es una relación que puede darse entre los objetos de dos clases. Para encontrarlas, sirve decir frases sobre objetos concretos:

- La Gaviota está matriculada en Quintero.
- El Albatros también está matriculado en Quintero.
- Ana está al mando de la Gaviota.

Detrás de esas frases hay barcos, puertos y capitanes, y dos relaciones: la matrícula y el mando.

```uml
class Puerto
class Barco
class Capitan
Puerto "1 base" -- "0..* flota" Barco : Matrícula
Barco "0..1 a cargo" -- "1 capitán" Capitan : Mando
```

La línea puede llevar tres cosas, y ninguna es obligatoria:

- El **nombre** de la asociación, al centro. Se usa un sustantivo en singular.
- El **rol** de cada clase, junto a ella. Dice qué papel juega en la relación: para un barco, el puerto es su base; para el puerto, los barcos son su flota.
- La **multiplicidad**, también junto a cada clase. Dice cuántos objetos participan.

## Leer la multiplicidad

Párate en **un** objeto de una clase y mira el número del otro extremo:

- Un puerto tiene 0 o más barcos en su flota.
- Un barco tiene exactamente 1 puerto base.
- Un capitán tiene a cargo 0 o 1 barco.
- Un barco tiene 1 capitán.

El error clásico es ponerla al revés. El `0..*` va al lado de `Barco`, porque lo que se cuenta son barcos.

```pip
idea: "Párate en un solo objeto y mira el número del otro extremo: eso es cuántos puede tener."
question: Taller "1" -- "0..*" Bicicleta. ¿Cuántos talleres tiene una bicicleta?
options:
  - Uno
  - Ninguno o varios
  - No se puede saber
answer: 0
explain: Parado en la bicicleta, se mira el número que está junto a Taller.
```

Cada multiplicidad se programa de una forma distinta en la clase del **otro** extremo:

| Multiplicidad | Significa | En Java |
| --- | --- | --- |
| `1` | exactamente uno | un atributo que llega en el constructor |
| `0..1` | uno o ninguno | un atributo que puede ser `null` |
| `0..*` o `*` | los que sean | una colección |
| `1..*` | al menos uno | una colección que nunca puede quedar vacía |
| `2..5` | entre dos y cinco | una colección que revisa los dos límites |

A veces verás `1..1`, que es lo mismo que `1`. Cuál corresponde depende de lo que quieras representar. Si el sistema tuviera que recordar a todos los capitanes que ha tenido cada barco, ese `1` pasaría a ser `1..*`.

## Las dos puntas en el código

Si desde el puerto se llega a sus barcos y desde el barco a su puerto, hay dos atributos que cuentan la misma historia. Tienen que cambiar juntos, y para eso conviene que un solo método se encargue de las dos puntas:

```java run
import java.util.ArrayList;

class Puerto {
    private String nombre;
    private ArrayList<Barco> flota = new ArrayList<>();

    public Puerto(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public int cuantos() {
        return flota.size();
    }

    public void recibir(Barco b) {
        flota.add(b);
    }

    public void despedir(Barco b) {
        flota.remove(b);
    }
}

class Barco {
    private String nombre;
    private Puerto base;

    public Barco(String nombre, Puerto base) {
        this.nombre = nombre;
        this.base = base;
        base.recibir(this);
    }

    public void cambiarBase(Puerto nueva) {
        base.despedir(this);
        base = nueva;
        base.recibir(this);
    }

    @Override
    public String toString() {
        return nombre + ", de " + base.getNombre();
    }
}

public class Main {
    public static void main(String[] args) {
        Puerto quintero = new Puerto("Quintero");
        Puerto ancud = new Puerto("Ancud");
        Barco gaviota = new Barco("Gaviota", quintero);
        new Barco("Albatros", quintero);
        gaviota.cambiarBase(ancud);
        System.out.println(gaviota);
        System.out.println(quintero.cuantos() + " y " + ancud.cuantos());
    }
}
```

```output
Gaviota, de Ancud
1 y 1
```

Como la base es exactamente una, llega en el constructor y no hay forma de crear un barco sin puerto. `this` es el propio barco, que se entrega para que el puerto lo anote. Si `cambiarBase` olvidara despedirse, la Gaviota estaría en dos flotas a la vez y el diagrama dejaría de ser cierto.

```pip
idea: Si los dos lados se conocen, un solo método debe cambiar las dos puntas. Si no, cada clase cuenta una historia distinta.
question: ¿Quién agrega un barco nuevo a la flota de su puerto?
options:
  - Main, después de crearlo
  - El constructor de Barco
  - El constructor de Puerto
answer: 1
explain: Al construirse, el barco se entrega a su puerto con this.
```

## Navegabilidad

Mantener las dos puntas tiene su costo. Si solo hace falta ir en una dirección, se dibuja una flecha hacia la clase que se puede alcanzar:

```uml
class Barco
class Puerto
Barco "0..*" --> "1 base" Puerto
```

Esto dice que un barco conoce su puerto y que el puerto no conoce sus barcos. En Java, solo `Barco` tiene un atributo. Una línea sin flechas no se compromete: puede ir en las dos direcciones, o simplemente no se ha decidido.

## Más de una línea

Entre dos clases puede haber más de una asociación. Ahí los roles dejan de ser un adorno, porque son lo único que las distingue:

```uml
class Viaje
  - fecha: String

class Puerto
  - nombre: String

Viaje "0..* salidas" -- "1 origen" Puerto
Viaje "0..* llegadas" -- "1 destino" Puerto
```

Y una clase puede asociarse consigo misma, cuando la relación es entre objetos del mismo tipo:

```uml
class Barco
  - nombre: String

Barco "0..1 remolcador" -- "0..* remolcados" Barco : Remolque
```

Un barco puede ir remolcado por otro, y uno puede remolcar a varios. En Java son dos atributos de `Barco` dentro de `Barco`, uno simple y una lista.

```quiz
question: "Una persona puede tener varias tarjetas y cada tarjeta es de una sola persona. ¿Dónde va cada multiplicidad?"
options:
  - "1 al lado de Tarjeta y 0..* al lado de Persona"
  - "1 al lado de Persona y 0..* al lado de Tarjeta"
  - "0..* en los dos extremos"
  - "Solo 0..*, al centro de la línea"
answer: 1
explain: Se escribe junto a lo que se cuenta. Parado en una persona se cuentan tarjetas, que son 0 o más; parado en una tarjeta se cuentan personas, y es una.
```

```quiz
question: "El diagrama muestra Pedido --> Cliente, con la flecha hacia Cliente. ¿Qué atributo falta en el código si la clase Cliente está vacía?"
options:
  - Una lista de pedidos en Cliente
  - Un Cliente en Pedido
  - Los dos anteriores
  - Ninguno
answer: 1
explain: La flecha indica que desde un pedido se llega a su cliente, así que el atributo está en Pedido. Cliente no conoce sus pedidos, y por eso no le falta nada.
```
