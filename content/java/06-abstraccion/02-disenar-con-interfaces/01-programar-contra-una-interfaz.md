---
title: Programar contra una interfaz
minutes: 18
---

Un local arrienda parlantes para fiestas. Compró unos de marca Norte y escribió un programa que los usa:

```java
ParlanteNorte p = new ParlanteNorte();
p.encender();
for (String cancion : lista) {
    p.tocar(cancion);
}
p.apagar();
```

Después llegaron unos de marca Sur. Hacen lo mismo, pero su clase tiene otros nombres:

```java
AltavozSur a = new AltavozSur();
a.power(true);
for (String cancion : lista) {
    a.play(cancion, 80);
}
a.power(false);
```

Los dos programas son iguales en todo lo que importa, y aun así hubo que escribirlo dos veces. Con cada marca nueva habrá que copiarlo de nuevo, porque el programa está atado al nombre de una clase.

## Primero, lo que el programa necesita

La salida es dar vuelta la pregunta. En lugar de partir por lo que ofrece cada marca, se escribe en una interfaz lo que necesita **quien los usa**:

```java
interface Parlante {
    void encender();

    void tocar(String cancion);

    void apagar();
}
```

Ahora la fiesta trabaja con cualquier `Parlante`, y las clases se ajustan a la interfaz. Si puedes modificar la clase, basta con agregarle `implements Parlante`. Pero la de marca Sur viene hecha, y sus métodos se llaman de otra forma. Ahí se usa un **adaptador**: una clase tuya que cumple la interfaz y que por dentro le habla a la ajena.

```java run
interface Parlante {
    void encender();

    void tocar(String cancion);

    void apagar();
}

class ParlanteNorte implements Parlante {
    @Override
    public void encender() {
        System.out.println("Norte: hola");
    }

    @Override
    public void tocar(String cancion) {
        System.out.println("Norte: " + cancion);
    }

    @Override
    public void apagar() {
        System.out.println("Norte: chao");
    }
}

/** Viene del fabricante y no se puede modificar. */
class AltavozSur {
    public void power(boolean encendido) {
        System.out.println("Sur " + (encendido ? "on" : "off"));
    }

    public void play(String tema, int volumen) {
        System.out.println("Sur al " + volumen + "%: " + tema);
    }
}

class AdaptadorSur implements Parlante {
    private AltavozSur altavoz = new AltavozSur();

    @Override
    public void encender() {
        altavoz.power(true);
    }

    @Override
    public void tocar(String cancion) {
        altavoz.play(cancion, 80);
    }

    @Override
    public void apagar() {
        altavoz.power(false);
    }
}

class Fiesta {
    private Parlante parlante;

    public Fiesta(Parlante parlante) {
        this.parlante = parlante;
    }

    public void animar(String[] lista) {
        parlante.encender();
        for (String cancion : lista) {
            parlante.tocar(cancion);
        }
        parlante.apagar();
    }
}

public class Main {
    public static void main(String[] args) {
        String[] lista = {"Marea", "Volver"};
        new Fiesta(new ParlanteNorte()).animar(lista);
        new Fiesta(new AdaptadorSur()).animar(lista);
    }
}
```

```output
Norte: hola
Norte: Marea
Norte: Volver
Norte: chao
Sur on
Sur al 80%: Marea
Sur al 80%: Volver
Sur off
```

`Fiesta` no nombra ninguna marca. Cuando llegue una tercera, se escribe un adaptador y se cambia el `new` de `Main`. Nada más se toca.

```pip
idea: Parte por lo que necesita quien usa los objetos. Eso es la interfaz, y las clases se ajustan a ella.
question: Fiesta recibe un Parlante. ¿Cuál de estos objetos se le puede entregar?
options:
  - new AltavozSur()
  - new AdaptadorSur()
  - Cualquiera de los dos
answer: 1
explain: AltavozSur sabe tocar música, pero no implementa Parlante.
```

```uml
class Fiesta

interface Parlante
  + encender()
  + tocar(cancion: String)
  + apagar()

class ParlanteNorte

class AdaptadorSur

class AltavozSur
  + power(encendido: boolean)
  + play(tema: String, volumen: int)

Fiesta --> Parlante
Parlante <|.. ParlanteNorte
Parlante <|.. AdaptadorSur
AdaptadorSur *-- AltavozSur
fila: Fiesta
fila: Parlante
fila: ParlanteNorte AdaptadorSur
fila: AltavozSur
```

En el dibujo se ve que `Fiesta` solo apunta a la interfaz. Eso es **programar contra una interfaz**: depender de lo que un objeto hace, y no de qué clase es.

## Qué poner en la interfaz

- Solo lo que usa el programa. El parlante Sur quizás tenga luces, pero si `Fiesta` no las pide, no van.
- Nombres del problema, no de una marca. `tocar` sirve para cualquiera; `play80` no.
- Los detalles que solo tiene uno, como el volumen, se resuelven dentro del adaptador.

```pip
idea: "Un adaptador es un traductor: por fuera cumple la interfaz, y por dentro le habla a la clase ajena con sus propias palabras."
```

```quiz
question: "¿Qué relación tiene un adaptador con la clase ajena que adapta?"
options:
  - La extiende, para heredar sus métodos
  - Tiene un objeto de esa clase y le pasa los encargos
  - Copia su código con otros nombres
  - Ninguna, solo se parecen
answer: 1
explain: El adaptador guarda un objeto de la clase ajena en un atributo. Quien lo usa ve los métodos de la interfaz, y cada uno llama por dentro al que corresponda.
```

```quiz
question: Llega una marca Este con los métodos start(), song(String) y stop(). ¿Qué hay que cambiar en Fiesta?
options:
  - Agregarle un if para la marca Este
  - Cambiar el tipo de su atributo
  - Escribir otra clase FiestaEste
  - Nada
answer: 3
explain: Fiesta depende de Parlante. Se escribe un AdaptadorEste que lo implemente, y se le entrega uno a Fiesta como a cualquier otro.
```
