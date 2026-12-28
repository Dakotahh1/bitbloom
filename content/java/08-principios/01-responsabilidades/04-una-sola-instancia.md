---
title: Una sola instancia
minutes: 14
---

A veces la regla de creación es muy estricta: de cierta clase debe existir **un solo objeto**. Las preferencias de una aplicación son un buen caso. Si cada ventana creara las suyas, cambiar el idioma en una no se vería en las otras.

La solución se llama **Singleton**, y tiene tres piezas:

```java run
class Preferencias {
    private static Preferencias unica;

    private String idioma = "español";

    private Preferencias() {
        System.out.println("(se crean las preferencias)");
    }

    public static Preferencias obtener() {
        if (unica == null) {
            unica = new Preferencias();
        }
        return unica;
    }

    public String getIdioma() {
        return idioma;
    }

    public void setIdioma(String idioma) {
        this.idioma = idioma;
    }
}

class Ventana {
    private String titulo;

    public Ventana(String titulo) {
        this.titulo = titulo;
    }

    public void mostrar() {
        System.out.println(titulo + " en " + Preferencias.obtener().getIdioma());
    }
}

public class Main {
    public static void main(String[] args) {
        Ventana inicio = new Ventana("Inicio");
        Ventana ayuda = new Ventana("Ayuda");
        inicio.mostrar();
        Preferencias.obtener().setIdioma("mapudungun");
        inicio.mostrar();
        ayuda.mostrar();
    }
}
```

```output
(se crean las preferencias)
Inicio en español
Inicio en mapudungun
Ayuda en mapudungun
```

1. El **constructor es privado**, así que nadie más puede hacer `new`.
2. Un **atributo `static`** guarda el único objeto. Es de la clase, no de un objeto, y por eso hay uno solo.
3. Un **método `static`** lo entrega, y lo crea la primera vez que alguien lo pide.

```pip
idea: El constructor privado impide crear más. El método static es la única puerta para pedirlo.
question: Un programa llama tres veces a obtener(). ¿Cuántas veces se ejecuta el constructor?
options:
  - Una
  - Tres
  - Ninguna
answer: 0
explain: La primera llamada crea el objeto. Las otras encuentran que unica ya no es null.
```

Si otra clase intenta crear uno, el programa no compila:

```java run error
class Preferencias {
    private static Preferencias unica = new Preferencias();

    private Preferencias() {
    }

    public static Preferencias obtener() {
        return unica;
    }
}

public class Main {
    public static void main(String[] args) {
        Preferencias p = new Preferencias();
    }
}
```

Esta versión es más corta: crea el objeto junto con la clase, sin esperar a que lo pidan. Sirve cuando crearlo no cuesta nada.

## Qué se gana

Quien usa la clase no sabe cuándo se creó el objeto ni cuántos hay. La regla está en un solo lugar, y mañana puede ser otra: a lo más tres objetos, uno por persona, o uno distinto mientras se prueba el programa. En todos los casos se sigue llamando a `obtener()`.

## Qué se pierde

Un Singleton se puede tocar desde cualquier parte, y eso tiene un costo:

- **No se ve quién lo usa.** El constructor de `Ventana` pide un título y nada más, pero la ventana también depende de las preferencias. Hay que leer su código para saberlo.
- **Todos comparten su estado.** Si algo queda mal, pudo haber sido cualquiera.
- **Cuesta probar.** Una prueba que cambia el idioma afecta a la que viene después.

Por eso conviene reservarlo para lo que de verdad es único. Si solo quieres evitar pasar un objeto como parámetro, pásalo: el parámetro deja a la vista de quién depende cada clase.

```quiz
question: "¿Por qué obtener() tiene que ser static?"
options:
  - Para que se ejecute más rápido
  - Porque para llamar a un método que no lo es se necesita un objeto, y justo eso es lo que se está pidiendo
  - Porque el constructor es privado
  - Para que el objeto no se pueda modificar
answer: 1
explain: Sin static habría que tener unas Preferencias para poder pedir las Preferencias. El método de clase se llama con el nombre de la clase, sin ningún objeto.
```

```quiz
question: "a = Preferencias.obtener(); b = Preferencias.obtener();. ¿Qué vale a == b?"
options:
  - "true, porque es el mismo objeto"
  - "false, porque son dos variables"
  - "true solo si tienen el mismo idioma"
  - No compila
answer: 0
explain: Las dos llamadas entregan la misma referencia. == pregunta justamente si se trata del mismo objeto.
```
