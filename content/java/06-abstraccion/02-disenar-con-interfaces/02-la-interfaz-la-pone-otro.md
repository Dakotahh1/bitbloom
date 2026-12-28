---
title: Cuando la interfaz la pone otro
minutes: 16
---

En la lección anterior las clases ya existían y la interfaz las unió. Muchas veces es al revés: alguien escribe hoy una clase que va a trabajar con objetos que se inventarán mañana.

Piensa en un canal de noticias. Cada vez que publica un titular, avisa a todos los suscritos. ¿Qué son los suscritos? Un teléfono, una pantalla en la calle, un archivo donde se guardan. Quien programa `Canal` no puede saberlo, pero sí sabe qué va a pedirles: que reciban un titular.

```java run
import java.util.ArrayList;

interface Suscriptor {
    int LARGO_MAXIMO = 30;

    void avisar(String titular);
}

class Canal {
    private ArrayList<Suscriptor> suscritos = new ArrayList<>();

    public void suscribir(Suscriptor s) {
        suscritos.add(s);
    }

    public void publicar(String titular) {
        if (titular.length() > Suscriptor.LARGO_MAXIMO) {
            titular = titular.substring(0, Suscriptor.LARGO_MAXIMO) + "...";
        }
        for (Suscriptor s : suscritos) {
            s.avisar(titular);
        }
    }
}

class Telefono implements Suscriptor {
    private String duenio;

    public Telefono(String duenio) {
        this.duenio = duenio;
    }

    @Override
    public void avisar(String titular) {
        System.out.println("[" + duenio + "] " + titular);
    }
}

class Contador implements Suscriptor {
    private int cuantos;

    @Override
    public void avisar(String titular) {
        cuantos++;
    }

    public int getCuantos() {
        return cuantos;
    }
}

public class Main {
    public static void main(String[] args) {
        Canal canal = new Canal();
        Contador contador = new Contador();
        canal.suscribir(new Telefono("Ana"));
        canal.suscribir(contador);
        canal.suscribir(t -> System.out.println(t.toUpperCase()));
        canal.publicar("Vuelve el tren al sur");
        canal.publicar("Encuentran una ballena en la bahía");
        System.out.println(contador.getCuantos() + " titulares");
    }
}
```

```output
[Ana] Vuelve el tren al sur
VUELVE EL TREN AL SUR
[Ana] Encuentran una ballena en la b...
ENCUENTRAN UNA BALLENA EN LA B...
2 titulares
```

- `Canal` se puede compilar sin que exista ningún suscriptor. Su código está completo.
- La interfaz es una **condición** que `Canal` les pone a los demás: si quieres recibir titulares, ten un método `avisar`. Un teléfono y un contador no se parecen en nada más.
- Como `Suscriptor` tiene un solo método, también se puede entregar una lambda.

```pip
idea: "A veces la interfaz la escribe quien va a usar los objetos: es la condición que les pone a los que lleguen después."
question: Quieres que los titulares se guarden en una lista. ¿Qué escribes?
options:
  - Un if dentro de Canal
  - Una clase que implemente Suscriptor
  - Otro Canal
answer: 1
explain: "Canal no cambia: basta con suscribir un objeto que sepa recibir avisos."
```

## Constantes en una interfaz

Una interfaz no tiene atributos de cada objeto, pero sí puede tener constantes. `int LARGO_MAXIMO = 30;` es `public static final` sin escribirlo, y se usa con el nombre de la interfaz: `Suscriptor.LARGO_MAXIMO`. Las clases que la implementan pueden escribir solo `LARGO_MAXIMO`.

## Dos caminos hacia una superclase

Una clase o interfaz que está arriba de otras puede aparecer de dos maneras:

| | Por lo que comparten | Por lo que se les pide |
| --- | --- | --- |
| Cómo aparece | dos clases repiten código y se saca lo común | una clase necesita tratar igual a objetos desconocidos |
| Quién la define | quien escribe las clases de abajo | quien las usa |
| Suele ser | una clase, muchas veces abstracta | una interfaz |
| Ejemplo | `Equipo`, de `Bicicleta` y `Kayak` | `Suscriptor`, de `Canal` |

Si además de pedir un método hay código que todos van a repetir, se puede tener las dos cosas: la interfaz con el contrato y una clase abstracta que la implementa a medias, para quien quiera partir desde ahí.

```pip
idea: Al sacar lo común de clases que ya existen suele salir una clase abstracta. Al pedirles algo a clases que no conoces, una interfaz.
```

```quiz
question: "¿Quién debería escribir la interfaz Suscriptor?"
options:
  - Quien programa Telefono
  - Quien programa Canal
  - Quien escribe Main
  - Cada suscriptor escribe la suya
answer: 1
explain: Canal es quien sabe qué necesita pedir. Si cada suscriptor pusiera sus propios métodos, Canal tendría que conocerlos a todos, y volveríamos al problema del principio.
```

```quiz
question: "Una interfaz declara double IVA = 0.19;. ¿Qué pasa si una clase que la implementa hace IVA = 0.21;?"
options:
  - Cambia el valor solo en ese objeto
  - Cambia el valor para todas las clases
  - No compila, porque es una constante
  - Se detiene al ejecutar
answer: 2
explain: Todo atributo de una interfaz es public static final, aunque no lo diga. final impide volver a asignarlo.
```
