---
title: Un sistema de tres niveles
minutes: 25
---

Un vivero tiene varios invernaderos, y cada invernadero tiene varias plantas. Son tres clases y dos colecciones, una dentro de la otra:

```uml
class Vivero
  - invernaderos: Riel
  - buscarInvernadero(codigo: String): Invernadero
  + agregarInvernadero(nuevo: Invernadero): boolean
  + agregarPlanta(codigo: String, p: Planta): boolean
  + buscarPlanta(nombre: String): Planta

class Invernadero
  - codigo: String
  - plantas: Bolsa
  + getCodigo(): String
  + agregarPlanta(p: Planta): boolean
  + buscarPlanta(nombre: String): Planta

class Planta
  - nombre: String
  - altura: int
  + getNombre(): String
  + getAltura(): int

Vivero "1" -- "*" Invernadero
Invernadero "1" -- "*" Planta
```

La regla que ordena todo es una sola: **cada clase se encarga de su propia colección**. El vivero no sabe que las plantas están en una `Bolsa`. Cuando necesita algo de ellas, se lo pide al invernadero.

```pip
idea: Cada clase se encarga de su propia colección. Si necesitas algo de otra, se lo pides con un método.
question: El vivero busca una planta. ¿Quién revisa la Bolsa donde están?
options:
  - El vivero
  - Cada invernadero
  - Main
answer: 1
explain: El vivero les pregunta a sus invernaderos, uno por uno.
```

## De adentro hacia afuera

Conviene escribir primero la clase que no depende de ninguna otra, después la que la usa y al final el sistema:

```java run
class Planta {
    private String nombre;
    private int altura;

    public Planta(String nombre, int altura) {
        this.nombre = nombre;
        this.altura = altura;
    }

    public String getNombre() {
        return nombre;
    }

    public int getAltura() {
        return altura;
    }
}

class Invernadero {
    private String codigo;
    private Bolsa plantas = new Bolsa();

    public Invernadero(String codigo) {
        this.codigo = codigo;
    }

    public String getCodigo() {
        return codigo;
    }

    public Planta buscarPlanta(String nombre) {
        for (int i = 0; i < plantas.cuantos(); i++) {
            Planta p = (Planta) plantas.ver(i);
            if (p.getNombre().equals(nombre)) {
                return p;
            }
        }
        return null;
    }

    public boolean agregarPlanta(Planta p) {
        if (buscarPlanta(p.getNombre()) != null) {
            return false;
        }
        plantas.meter(p);
        return true;
    }
}

class Vivero {
    private Riel invernaderos = new Riel();

    private Invernadero buscarInvernadero(String codigo) {
        invernaderos.alInicio();
        while (!invernaderos.seAcabo()) {
            Invernadero i = (Invernadero) invernaderos.actual();
            if (i.getCodigo().equals(codigo)) {
                return i;
            }
            invernaderos.avanzar();
        }
        return null;
    }

    public boolean agregarInvernadero(Invernadero nuevo) {
        if (buscarInvernadero(nuevo.getCodigo()) != null) {
            return false;
        }
        invernaderos.enganchar(nuevo);
        return true;
    }

    public boolean agregarPlanta(String codigo, Planta p) {
        Invernadero i = buscarInvernadero(codigo);
        if (i == null) {
            return false;
        }
        return i.agregarPlanta(p);
    }

    public Planta buscarPlanta(String nombre) {
        invernaderos.alInicio();
        while (!invernaderos.seAcabo()) {
            Invernadero i = (Invernadero) invernaderos.actual();
            Planta p = i.buscarPlanta(nombre);
            if (p != null) {
                return p;
            }
            invernaderos.avanzar();
        }
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        Vivero v = new Vivero();
        System.out.println(v.agregarInvernadero(new Invernadero("Norte")));
        System.out.println(v.agregarInvernadero(new Invernadero("Sur")));
        System.out.println(v.agregarInvernadero(new Invernadero("Norte")));
        System.out.println(v.agregarPlanta("Sur", new Planta("Copihue", 30)));
        System.out.println(v.agregarPlanta("Sur", new Planta("Copihue", 55)));
        System.out.println(v.agregarPlanta("Este", new Planta("Boldo", 90)));
        System.out.println(v.buscarPlanta("Copihue").getAltura());
        System.out.println(v.buscarPlanta("Boldo"));
    }
}
```

```output
true
true
false
true
false
false
30
null
```

Mira cómo se reparten el trabajo:

- **La búsqueda se escribe una vez.** `buscarInvernadero` sirve para no repetir códigos y para encontrar dónde va una planta. Es privada porque es una herramienta interna.
- **El sistema delega.** `Vivero.agregarPlanta` encuentra el invernadero y le pasa la planta. Quien revisa si está repetida es el invernadero, que conoce sus plantas.
- **La respuesta del otro sirve de respuesta.** `return i.agregarPlanta(p);` devuelve lo mismo que contestó el invernadero.
- **Buscar en todos es preguntar de a uno.** La primera respuesta distinta de `null` es la buena. Si nadie la tiene, el `return null` del final queda fuera del ciclo.

El error más común es poner ese `return null` dentro del ciclo, en un `else`: así el programa solo le pregunta al primer invernadero.

```pip
idea: "Al buscar, el `return null` va después del ciclo: recién ahí les preguntaste a todos."
```

## No exportes tus colecciones

Sería fácil escribir esto en `Invernadero`:

```java
public Bolsa getPlantas() {
    return plantas;
}
```

Con esa línea, cualquiera que tenga el invernadero puede hacer `getPlantas().meter(...)` y agregar una planta repetida sin pasar por `agregarPlanta`. El `private` deja de servir. Por eso los enunciados piden **no exportar colecciones**: ningún método público entrega la colección interna de una clase.

Lo que sí se puede es entregar una colección nueva, creada dentro del método, con lo que se pidió:

```java run
class Invernadero {
    private Bolsa alturas = new Bolsa();

    public void medir(int altura) {
        alturas.meter(altura);
    }

    public Bolsa sobre(int minimo) {
        Bolsa altas = new Bolsa();
        for (int i = 0; i < alturas.cuantos(); i++) {
            int altura = (int) alturas.ver(i);
            if (altura > minimo) {
                altas.meter(altura);
            }
        }
        if (altas.cuantos() == 0) {
            return null;
        }
        return altas;
    }
}

public class Main {
    public static void main(String[] args) {
        Invernadero inv = new Invernadero();
        inv.medir(30);
        inv.medir(85);
        inv.medir(62);
        Bolsa altas = inv.sobre(50);
        altas.sacar(0);
        System.out.println(altas.cuantos());
        System.out.println(inv.sobre(50).cuantos());
        System.out.println(inv.sobre(100));
    }
}
```

```output
1
2
null
```

Sacar algo de la bolsa que entregó `sobre` no toca al invernadero: la próxima vez que preguntas, siguen siendo dos. Muchos enunciados piden además devolver `null` cuando no hay nada que entregar. Léelo con cuidado, porque una colección vacía y `null` no son lo mismo.

## Cómo partir

1. **Dibuja las clases** y anota en cada una qué colección tiene y qué objetos guarda.
2. **Escribe atributos y constructores.** Cada colección se crea con `new` en su clase. Olvidarlo es la causa más frecuente de `NullPointerException`.
3. **Escribe las búsquedas privadas**, que después usan casi todos los métodos.
4. **Por cada método, decide a quién le toca.** Si los datos están en la entidad, el trabajo es suyo y el sistema solo la llama.
5. **Revisa cada `return`:** qué se entrega cuando algo no existe, cuando se repite y cuando no hay nada.

```quiz
question: En Vivero.buscarPlanta alguien cambia el final del ciclo por if (p != null) { return p; } else { return null; }. ¿Cuándo falla?
options:
  - Siempre
  - Cuando la planta está en el primer invernadero
  - Cuando la planta está en el segundo invernadero
  - Cuando la planta no existe
answer: 2
explain: El método termina en la primera vuelta, encuentre o no. Si la planta está en el primero, o si no existe, la respuesta sale bien de todos modos, y por eso el error pasa inadvertido.
```

```quiz
question: ¿Cuál de estos métodos públicos de Invernadero exporta su colección?
options:
  - Uno que devuelve cuántas plantas hay
  - Uno que devuelve una Bolsa nueva con las plantas altas
  - Uno que devuelve el atributo plantas
  - Uno que devuelve la Planta de un nombre
answer: 2
explain: Quien recibe el atributo puede meter y sacar plantas sin que el invernadero se entere. Una Bolsa creada en el método es una copia de la lista, y se puede entregar.
```
