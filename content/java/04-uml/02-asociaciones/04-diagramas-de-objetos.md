---
title: Diagramas de objetos
minutes: 12
---

Un diagrama de clases dice qué **puede** pasar. Uno de objetos muestra qué hay en la memoria en un instante, como una fotografía. Sirve para comprobar un diseño con un caso concreto, y para seguir un programa cuando varias variables apuntan a lo mismo.

Las cajas se parecen a las de una clase, con tres diferencias:

- Arriba va `nombre:Clase`, subrayado y sin negrita.
- Los atributos llevan **valores** en lugar de tipos.
- No hay operaciones, porque son las mismas para todos los objetos de la clase.

```uml
object club: Equipo
  nombre = "Los Andes"

object ana: Ciclista
  nombre = "Ana"
  edad = 19

object :Ciclista as otro
  nombre = "Luis"
  edad = 24

club -- ana
club -- otro
fila: club
fila: ana otro
```

El segundo ciclista no tiene nombre de objeto, solo `:Ciclista`. Se deja **anónimo** cuando ninguna variable lo nombra, como pasa con los que se crean directo dentro de una lista. Y no hace falta poner todos los valores, solo los que importan para lo que quieres mostrar.

Las líneas entre objetos se llaman **enlaces**. No llevan multiplicidad: ya no se dice cuántos pueden ser, se ve cuántos son.

## Del código a la fotografía

Este programa crea dos objetos y tres variables:

```java run
class Faro {
    String nombre;
    int alcance;
    Faro vecino;

    Faro(String nombre, int alcance) {
        this.nombre = nombre;
        this.alcance = alcance;
    }
}

public class Main {
    public static void main(String[] args) {
        Faro norte = new Faro("Punta Norte", 20);
        Faro sur = new Faro("Punta Sur", 15);
        Faro guia = norte;
        norte.vecino = sur;
        guia.alcance = 25;
        System.out.println(norte.alcance);
        System.out.println(norte.vecino.nombre);
    }
}
```

```output
25
Punta Sur
```

Al terminar, la fotografía es esta:

```uml
object norte: Faro
  nombre = "Punta Norte"
  alcance = 25

object sur: Faro
  nombre = "Punta Sur"
  alcance = 15

norte --> sur : vecino
```

`guia` no es una caja más. Es otra variable que apunta al mismo objeto que `norte`, y en el diagrama van objetos, no variables. Contar los `new` que se ejecutaron dice cuántas cajas dibujar.

```pip
idea: En la fotografía van objetos, no variables. Cuenta los new que se ejecutaron y tendrás las cajas.
question: Un ciclo de 4 vueltas agrega un new Faro a una lista en cada una. ¿Cuántas cajas de Faro hay?
options:
  - Una
  - Cuatro
  - Ninguna, porque no tienen nombre
answer: 1
explain: Cada vuelta ejecuta un new. Son anónimos, pero son cuatro objetos.
```

## Comprobar un diseño

Todo diagrama de objetos tiene que respetar el de clases. Si un enlace no se puede dibujar, o una multiplicidad no se cumple, una de estas dos cosas está mal: el programa dejó los objetos en un estado que no debía, o el diseño no contempla un caso que sí ocurre.

Por eso conviene dibujar uno o dos casos raros antes de programar. Con «un barco tiene exactamente un capitán» en el diagrama, la fotografía de un barco recién construido, que todavía no tiene capitán, muestra de inmediato que ahí iba un `0..1`.

```pip
idea: "Un diagrama de objetos es un caso concreto: sirve para ver si tu diseño aguanta antes de programarlo."
```

```quiz
question: "Un programa ejecuta Taza a = new Taza(); Taza b = a; b = new Taza(); a = b;. ¿Cuántas tazas hay en el diagrama de objetos del final, contando solo las que alguna variable alcanza?"
options:
  - Ninguna
  - "1"
  - "2"
  - "4"
answer: 1
explain: Se crearon dos, pero al final a y b apuntan a la segunda. La primera quedó sin ninguna variable que la alcance, y Java la elimina de la memoria.
```

```quiz
question: "¿Qué hay de malo en una caja de objeto que dice ana: Ciclista y abajo edad: int?"
options:
  - Nada, está bien
  - Falta el signo de la visibilidad
  - Debe llevar un valor, como edad = 19, y no el tipo
  - Los objetos no llevan atributos
answer: 2
explain: El tipo ya está en el diagrama de clases y es igual para todos. Lo que cambia de un objeto a otro, y lo que se quiere ver, es el valor.
```
