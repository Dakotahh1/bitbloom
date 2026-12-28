---
title: Clases de asociación
minutes: 14
---

Un actor participa en varias obras de teatro, y en cada obra hay varios actores. Ahora hay que guardar el personaje que hace cada uno. ¿Dónde va ese dato?

- En `Actor` no puede ir, porque en otra obra hace otro personaje.
- En `Obra` tampoco, porque cada actor de la obra tiene el suyo.

El personaje no es del actor ni de la obra: es **de la relación** entre los dos. Cuando una asociación tiene datos propios, se convierte en clase y se une a la línea con otra punteada:

```uml
class Actor
  - nombre: String

class Obra
  - titulo: String

class Papel
  - personaje: String
  - escenas: int

Actor "1..* elenco" -- "0..* obras" Obra
(Actor, Obra) .. Papel
```

Se lee así: por cada pareja de un actor y una obra que están relacionados, hay un `Papel` con su personaje y sus escenas.

La señal para reconocerla es siempre la misma. Aparece en relaciones de muchos a muchos, con un dato que no sabes en qué lado poner: la nota de un alumno en un ramo, el precio de un producto en cada tienda, la fecha en que alguien arrendó algo.

```pip
idea: "Si un dato depende de los dos objetos a la vez, no es de ninguno: es de la relación."
question: Varias recetas llevan harina, cada una en distinta cantidad. ¿De quién es la cantidad?
options:
  - De la receta
  - De la harina
  - De la relación entre las dos
answer: 2
explain: La harina va en otra cantidad en cada receta, y una receta tiene muchas cantidades.
```

## En el código

Java no tiene una forma especial de escribirla. Es una clase común, que guarda una referencia a cada lado además de sus propios datos:

```java run
import java.util.ArrayList;

class Actor {
    private String nombre;

    public Actor(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}

class Papel {
    private Actor actor;
    private Obra obra;
    private String personaje;
    private int escenas;

    public Papel(Actor actor, Obra obra, String personaje, int escenas) {
        this.actor = actor;
        this.obra = obra;
        this.personaje = personaje;
        this.escenas = escenas;
    }

    public Actor getActor() {
        return actor;
    }

    public Obra getObra() {
        return obra;
    }

    public int getEscenas() {
        return escenas;
    }

    @Override
    public String toString() {
        return actor.getNombre() + " es " + personaje + " en " + obra.getTitulo();
    }
}

class Obra {
    private String titulo;
    private ArrayList<Papel> elenco = new ArrayList<>();

    public Obra(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }

    public Papel asignar(Actor actor, String personaje, int escenas) {
        for (Papel p : elenco) {
            if (p.getActor() == actor) {
                return null;
            }
        }
        Papel nuevo = new Papel(actor, this, personaje, escenas);
        elenco.add(nuevo);
        return nuevo;
    }

    public int escenasDe(Actor actor) {
        for (Papel p : elenco) {
            if (p.getActor() == actor) {
                return p.getEscenas();
            }
        }
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Actor ana = new Actor("Ana");
        Obra faro = new Obra("El faro");
        Obra tren = new Obra("Último tren");
        System.out.println(faro.asignar(ana, "la guardiana", 7));
        System.out.println(tren.asignar(ana, "una pasajera", 2));
        System.out.println(faro.asignar(ana, "la vecina", 1));
        System.out.println(faro.escenasDe(ana) + tren.escenasDe(ana));
    }
}
```

```output
Ana es la guardiana en El faro
Ana es una pasajera en Último tren
null
9
```

La lista de `Obra` ya no guarda actores, sino papeles, y desde cada papel se llega al actor. En el diagrama la línea une a `Actor` con `Obra`, pero en el código los dos se conocen a través de `Papel`.

`asignar` rechaza un segundo papel para el mismo actor. Esa regla viene del diagrama: una clase de asociación tiene **un solo** objeto por cada pareja. Si un actor pudiera hacer dos personajes en la misma obra, `Papel` tendría que ser una clase normal, unida con una línea a cada lado:

```uml
class Actor
class Papel
class Obra
Actor "1" -- "0..*" Papel
Papel "1..*" -- "1" Obra
```

Este segundo dibujo también es correcto para el código de arriba, y es el que más se parece a él. El primero dice algo más: que no se repiten parejas.

```pip
idea: "En el código es una clase común: una referencia a cada lado y sus propios datos. Hay un solo objeto por cada pareja."
```

```quiz
question: En una feria, varios puestos venden los mismos productos, cada uno a su precio. ¿Dónde va el precio?
options:
  - En Producto
  - En Puesto
  - En una clase de asociación entre Puesto y Producto
  - En la clase Feria
answer: 2
explain: El mismo producto cuesta distinto en cada puesto, y un puesto tiene muchos precios. El precio depende de los dos a la vez, así que pertenece a la relación.
```
