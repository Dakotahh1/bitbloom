---
title: Composición y agregación
minutes: 18
---

Algunas asociaciones dicen algo más fuerte que «se conocen»: una cosa **tiene** a la otra, como un todo y sus partes. UML distingue dos formas de tener, con un rombo en el lado del todo.

## Composición

Una bicicleta está hecha de un cuadro y dos ruedas. El rombo va **relleno**:

```uml
class Cuadro
  - talla: int

class Bicicleta
  - marca: String

class Rueda
  - presion: int

Bicicleta *-- "1" Cuadro
Bicicleta *-- "1 delantera" Rueda
Bicicleta *-- "1 trasera" Rueda
```

- Sin sus partes, el todo no existe: una bicicleta sin cuadro no es una bicicleta.
- Cada parte pertenece a **un solo** todo a la vez. Esa rueda no está en dos bicicletas.
- Las partes suelen ser de distintas clases, y cada una tiene su rol. La misma clase puede aparecer en más de un rol, como la rueda.

## Agregación

Un equipo reúne ciclistas. El rombo va **vacío**:

```uml
class Equipo
class Ciclista
Equipo "0..*" o-- "0..* integrantes" Ciclista
```

- El todo puede existir sin partes: un equipo recién formado no tiene a nadie.
- Una parte puede estar en más de uno: un ciclista corre por su club y por la selección.
- Las partes suelen ser todas de la misma clase.

La pregunta que mejor los separa es qué pasa cuando el todo desaparece. Si se disuelve el equipo, los ciclistas siguen existiendo. Si se funde una bicicleta, sus ruedas se fueron con ella.

```pip
idea: "Rombo relleno: las partes son solo suyas y se van con él. Rombo vacío: las partes existen por su cuenta."
question: Una lista de reproducción junta canciones, y la misma canción puede estar en varias. ¿Qué rombo va?
options:
  - Relleno
  - Vacío
  - Uno en cada extremo
answer: 1
explain: Si se borra la lista, las canciones siguen ahí.
```

## Se nota en el código

Un atributo es un atributo, y Java no distingue entre las dos. La diferencia está en **quién crea la parte y quién más la conoce**:

```java run
import java.util.ArrayList;

class Rueda {
    private int presion = 60;

    public void rodar(int km) {
        presion = Math.max(0, presion - km / 10);
    }

    public int getPresion() {
        return presion;
    }
}

class Bicicleta {
    private Rueda delantera = new Rueda();
    private Rueda trasera = new Rueda();

    public void rodar(int km) {
        delantera.rodar(km);
        trasera.rodar(km * 2);
    }

    public String presiones() {
        return delantera.getPresion() + " y " + trasera.getPresion();
    }
}

class Ciclista {
    private String nombre;
    private Bicicleta bicicleta = new Bicicleta();

    public Ciclista(String nombre) {
        this.nombre = nombre;
    }

    public void entrenar(int km) {
        bicicleta.rodar(km);
    }

    @Override
    public String toString() {
        return nombre + " (" + bicicleta.presiones() + ")";
    }
}

class Equipo {
    private ArrayList<Ciclista> integrantes = new ArrayList<>();

    public void sumar(Ciclista c) {
        integrantes.add(c);
    }

    public void entrenar(int km) {
        for (Ciclista c : integrantes) {
            c.entrenar(km);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Ciclista ana = new Ciclista("Ana");
        Equipo club = new Equipo();
        Equipo seleccion = new Equipo();
        club.sumar(ana);
        seleccion.sumar(ana);
        club.entrenar(50);
        seleccion.entrenar(100);
        club = null;
        System.out.println(ana);
    }
}
```

```output
Ana (45 y 30)
```

- `Bicicleta` crea sus ruedas con `new` y nunca las entrega. Nadie más puede guardarlas, así que no pueden terminar en otra bicicleta. Eso es composición.
- `Equipo` recibe ciclistas que ya existían. `Main` los conoce, y los dos equipos comparten a Ana. Eso es agregación.

Por eso un `getDelantera()` que devolviera la rueda rompería la composición: quien la reciba podría cambiarla sin que la bicicleta lo sepa. Es la misma razón por la que no se exportan colecciones.

```pip
idea: En el código, mira quién hace el new. Si el todo crea sus partes y no las entrega, es composición. Si las recibe ya creadas, es agregación.
question: Un acuario recibe peces que Main ya había creado. ¿Qué es?
options:
  - Composición
  - Agregación
  - Dependencia
answer: 1
explain: Main los creó y los sigue conociendo, así que existen sin el acuario.
```

| | Composición | Agregación |
| --- | --- | --- |
| Rombo | relleno | vacío |
| El todo sin partes | no existe | puede existir |
| Una parte en dos todos | no | sí |
| Clases de las partes | suelen ser distintas | suele ser una sola |
| Quién crea la parte | el todo | alguien de afuera |

> [!NOTE]
> El límite no siempre es claro, y depende del sistema. Para una tienda que vende repuestos, una rueda existe por su cuenta y puede cambiar de bicicleta. Cuando dudes, una asociación simple también es correcta.

```quiz
question: Una factura tiene líneas, cada una con un producto y una cantidad. Si se elimina la factura, sus líneas dejan de tener sentido, pero los productos siguen a la venta. ¿Cómo se dibuja?
options:
  - Factura con composición hacia Linea, y Linea asociada a Producto
  - Factura con agregación hacia Linea, y composición de Linea hacia Producto
  - Factura con composición hacia Linea y hacia Producto
  - Factura con agregación hacia Producto, sin la clase Linea
answer: 0
explain: Las líneas solo existen dentro de su factura, así que es composición. El producto existe sin la línea y aparece en muchas, así que basta una asociación.
```

```quiz
question: "¿Cuál de estos cambios convierte la composición de Bicicleta y Rueda en algo que ya no lo es?"
options:
  - Agregar un método que infle las dos ruedas
  - Que el constructor reciba dos ruedas creadas en otra parte
  - Que la presión inicial sea distinta en cada rueda
  - Agregar una tercera rueda de repuesto
answer: 1
explain: Si las ruedas llegan de afuera, quien las creó las conserva y podría montarlas también en otra bicicleta. En los otros casos la bicicleta sigue siendo la única que las conoce.
```
