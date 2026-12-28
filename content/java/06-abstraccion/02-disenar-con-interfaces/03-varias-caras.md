---
title: Una clase con varias caras
minutes: 15
---

Un teléfono saca fotos y también toca música. A quien toma las fotos no le interesa la música, y a quien pone la música no le interesan las fotos. Con una interfaz por cada capacidad, el mismo objeto se muestra distinto según quién lo use:

```java run
interface Camara {
    void fotografiar();
}

interface Reproductor {
    void tocar(String cancion);

    void callar();
}

class Telefono implements Camara, Reproductor {
    private int fotos;
    private String sonando = "nada";

    @Override
    public void fotografiar() {
        fotos++;
    }

    @Override
    public void tocar(String cancion) {
        sonando = cancion;
    }

    @Override
    public void callar() {
        sonando = "nada";
    }

    @Override
    public String toString() {
        return "fotos: " + fotos + ", suena: " + sonando;
    }
}

class Fotografa {
    private Camara camara;

    public Fotografa(Camara camara) {
        this.camara = camara;
    }

    public void trabajar() {
        camara.fotografiar();
        camara.fotografiar();
    }
}

class Animador {
    private Reproductor reproductor;

    public Animador(Reproductor reproductor) {
        this.reproductor = reproductor;
    }

    public void trabajar() {
        reproductor.tocar("una cueca");
    }
}

public class Main {
    public static void main(String[] args) {
        Telefono telefono = new Telefono();
        new Fotografa(telefono).trabajar();
        new Animador(telefono).trabajar();
        System.out.println(telefono);
    }
}
```

```output
fotos: 2, suena: una cueca
```

Hay un solo teléfono, visto desde tres tipos distintos. Dentro de `Fotografa`, la variable es una `Camara`, y `camara.tocar("...")` no compila. Eso es bueno por dos razones:

- La fotógrafa no puede callar la música por error: solo recibe lo que necesita.
- Mañana puede usar una cámara de verdad, que no toca canciones. Si pidiera un `Telefono`, no podría.

```pip
idea: El mismo objeto se puede mirar desde varios tipos. Cada quien ve solo la interfaz que recibió.
question: El animador tiene el mismo teléfono, guardado como Reproductor. ¿Puede sacar una foto?
options:
  - Sí, porque es un teléfono
  - No, eso no compila
  - Compila, pero falla al ejecutar
answer: 1
explain: Su variable es un Reproductor, y ese tipo no tiene fotografiar.
```

```uml
interface Camara
  + fotografiar()

interface Reproductor
  + tocar(cancion: String)
  + callar()

class Telefono
  - fotos: int
  - sonando: String

Camara <|.. Telefono
Reproductor <|.. Telefono
```

## Pocas cosas en cada interfaz

Se podría haber escrito una sola interfaz `Aparato` con los tres métodos. Una cámara de verdad tendría que implementarla completa, y escribir un `tocar` que no hace nada. Cuando una clase se ve obligada a dejar métodos vacíos, la interfaz es demasiado grande y conviene partirla.

```pip
idea: "Si una clase tiene que dejar métodos vacíos, la interfaz pide demasiado: conviene partirla."
```

## Interfaces que extienden interfaces

Si alguien necesita las dos capacidades juntas, se puede crear una interfaz que las reúna. Entre interfaces se usa `extends`, y ahí sí se permiten varias:

```java
interface EstudioPortatil extends Camara, Reproductor {
    void grabarVideo(int segundos);
}
```

Una clase que implemente `EstudioPortatil` tiene que escribir los cuatro métodos, y se puede usar donde pidan cualquiera de los tres tipos.

## Preguntar por una capacidad

`instanceof` también funciona con interfaces. En una lista de aparatos variados, `a instanceof Camara` dice cuáles sacan fotos, sin importar de qué clase son:

```java
for (Object a : aparatos) {
    if (a instanceof Camara) {
        ((Camara) a).fotografiar();
    }
}
```

```quiz
question: Fotografa recibe una Camara. ¿Qué gana frente a recibir un Telefono?
options:
  - El programa corre más rápido
  - Sirve con cualquier cámara y no puede tocar lo que no le corresponde
  - Puede llamar a más métodos del teléfono
  - Nada, es lo mismo
answer: 1
explain: Pedir el tipo más pequeño que alcanza deja entrar a más objetos y muestra menos de cada uno. Las dos cosas hacen más fácil cambiar el programa después.
```

```quiz
question: "¿Cuál de estas declaraciones es válida?"
options:
  - "interface C extends A, B, si A y B son interfaces"
  - "interface C implements A, si A es una interfaz"
  - "class C extends A, B, si A y B son clases"
  - "interface C extends A, si A es una clase"
answer: 0
explain: Una interfaz extiende a otras interfaces, y pueden ser varias. No implementa nada, porque no escribe el código, y no puede extender una clase.
```
