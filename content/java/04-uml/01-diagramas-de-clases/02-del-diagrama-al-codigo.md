---
title: Del diagrama al código
minutes: 18
---

Con un diagrama completo, buena parte de la clase se escribe sola. Este es el de una clase que vas a programar:

```uml
class Mochila
  - LIMITE: int = 20 {static}
  - duenio: String
  - gramos: int
  + Mochila(duenio: String)
  + guardar(gramos: int): boolean
  + vaciar(): int
  + kilosLibres(): double
```

Cada línea del diagrama es una declaración, y se pueden pasar una por una:

1. El nombre da la línea `class Mochila`.
2. Cada atributo pasa a ser un campo. El que está subrayado lleva `static`. Escrito en mayúsculas y con su valor, es una constante, así que además lleva `final`.
3. Cada operación pasa a ser la primera línea de un método.

Con eso ya tienes el esqueleto. Lo que el diagrama **no** dice es qué hace cada método, y eso viene del enunciado: `LIMITE` está en kilos, `guardar` rechaza lo que no cabe y `vaciar` devuelve los gramos que había.

```java run
class Mochila {
    private static final int LIMITE = 20;
    private String duenio;
    private int gramos;

    public Mochila(String duenio) {
        this.duenio = duenio;
    }

    public boolean guardar(int gramos) {
        if (this.gramos + gramos > LIMITE * 1000) {
            return false;
        }
        this.gramos += gramos;
        return true;
    }

    public int vaciar() {
        int habia = gramos;
        gramos = 0;
        return habia;
    }

    public double kilosLibres() {
        return LIMITE - gramos / 1000.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Mochila m = new Mochila("Ana");
        System.out.println(m.guardar(12500));
        System.out.println(m.guardar(8000));
        System.out.println(m.kilosLibres());
        System.out.println(m.vaciar());
    }
}
```

```output
true
false
7.5
12500
```

`habia` es una variable local de `vaciar`. Existe solo mientras el método se ejecuta y no aparece en el diagrama.

```pip
idea: Cada línea del diagrama es una declaración. Cópialas primero, y después piensa qué hace cada método.
question: "¿Cómo queda en Java la línea - usados: int, si está subrayada?"
options:
  - private int usados;
  - private static int usados;
  - public static int usados;
answer: 1
explain: Subrayado quiere decir static, y el signo menos, private.
```

## Del código al diagrama

El camino inverso también se pide. Conviene hacerlo en este orden:

1. Dibuja una caja por cada clase, solo con el nombre.
2. Copia los atributos y las operaciones con su símbolo, y subraya los que son `static`.
3. Dibuja las líneas entre las cajas.

Para el tercer paso hay que mirar cómo se conocen las clases.

## Cuando una clase conoce a otra

Hay dos situaciones, y se dibujan distinto:

```uml
class Tienda
  - mochilas: ArrayList<Mochila>
  + pesar(m: Mochila, b: Balanza): double

class Mochila
  - gramos: int

class Balanza
  + pesar(gramos: int): double

Tienda "1" -- "0..*" Mochila
Tienda ..> Balanza : usa
fila: Tienda
fila: Mochila Balanza
```

- **Asociación**, con línea continua: una clase guarda a la otra en un atributo. La tienda tiene sus mochilas, y las sigue teniendo cuando el método termina.
- **Dependencia**, con línea punteada y flecha: la usa un momento, porque la recibe como parámetro o la crea dentro de un método. La tienda ocupa una balanza para pesar y después no la recuerda.

```pip
idea: "Si la guarda en un atributo, línea continua: es una asociación. Si solo la usa un momento, punteada: es una dependencia."
question: Curso tiene un atributo de tipo Sala. ¿Qué línea va entre las dos?
options:
  - Una continua
  - Una punteada con flecha
  - Ninguna
answer: 0
explain: La guarda, así que la sigue conociendo cuando el método termina.
```

La asociación es la más importante y tiene todo el tema que viene. La otra gran relación, «es un tipo de», llega con la herencia.

> [!TIP]
> Si un atributo es de una clase tuya, la línea ya lo dice todo. En un diagrama hecho a mano puedes dibujar solo la línea y no repetir el atributo dentro de la caja.

```quiz
question: "El método informe de Reporte crea una Impresora, la usa y termina. Reporte no tiene ningún atributo de ese tipo. ¿Qué línea va entre las dos?"
options:
  - Ninguna
  - Una asociación, con línea continua
  - Una dependencia, con línea punteada y flecha hacia Impresora
  - Una dependencia, con flecha hacia Reporte
answer: 2
explain: La usa sin guardarla, así que es una dependencia. La flecha va desde quien usa hacia lo usado, porque Reporte necesita a Impresora y no al revés.
```

```quiz
question: ¿Qué parte de una clase no se puede saber mirando solo su diagrama?
options:
  - Qué métodos son privados
  - Qué recibe el constructor
  - Qué hace guardar cuando algo no cabe
  - Qué atributos son de la clase y no de cada objeto
answer: 2
explain: El diagrama muestra cómo se llama a cada método y qué devuelve, no lo que hace por dentro. Esa parte la da el enunciado, o una nota escrita junto a la caja.
```
