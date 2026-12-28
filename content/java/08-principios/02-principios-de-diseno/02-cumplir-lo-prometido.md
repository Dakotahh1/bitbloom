---
title: Cumplir lo prometido
minutes: 18
---

El principio anterior descansa en una confianza: que cualquier subclase se puede usar donde se esperaba la superclase. El compilador revisa que los métodos existan, pero no que hagan lo que se espera de ellos.

Mira esta alcancía y su subclase:

```java run
class Alcancia {
    private int monedas;

    /** Guarda las monedas. */
    public void meter(int cuantas) {
        monedas += cuantas;
    }

    public int vaciar() {
        int habia = monedas;
        monedas = 0;
        return habia;
    }
}

class AlcanciaChica extends Alcancia {
    private int adentro;

    @Override
    public void meter(int cuantas) {
        int caben = Math.min(cuantas, 10 - adentro);
        adentro += caben;
        super.meter(caben);
    }

    @Override
    public int vaciar() {
        adentro = 0;
        return super.vaciar();
    }
}

public class Main {
    /** Pasa todo lo de una alcancía a la otra. */
    static void traspasar(Alcancia de, Alcancia a) {
        a.meter(de.vaciar());
    }

    public static void main(String[] args) {
        Alcancia mia = new Alcancia();
        mia.meter(25);
        Alcancia nueva = new AlcanciaChica();
        traspasar(mia, nueva);
        System.out.println("Quedaron " + nueva.vaciar() + " monedas de 25");
    }
}
```

```output
Quedaron 10 monedas de 25
```

Se perdieron 15 monedas, y nadie avisó. ¿Quién tiene la culpa? `traspasar` está bien: `Alcancia` promete que `meter` guarda las monedas. Es `AlcanciaChica` la que rompe la promesa.

## El principio de sustitución

Barbara Liskov lo formuló en 1988, y por eso se llama LSP, por *Liskov substitution principle*: el código que usa una clase debe funcionar bien con **cualquiera de sus subclases, sin saber cuál es**. Dicho de otra forma, todo lo que es cierto para la superclase tiene que seguir siéndolo para las subclases.

Una subclase puede hacer las cosas de otra manera, o hacer más. Lo que no puede es:

- **Pedir más** que la superclase: aceptar solo algunos de los datos que ella aceptaba.
- **Entregar menos**: devolver `null` donde nunca se devolvía, o dejar sin hacer una parte.
- **Negarse**: lanzar una excepción porque «esto conmigo no se puede».

```pip
idea: Una subclase puede hacerlo a su manera, pero no sorprender a quien usaba la superclase.
question: Impresora promete imprimir cualquier texto. ¿Cuál de sus subclases cumple?
options:
  - La que corta los textos largos
  - La que lanza una excepción si hay tildes
  - La que además cuenta las hojas
answer: 2
explain: Hacer más está permitido. Las otras dos fallan con algunos textos.
```

## Un «es un» que no lo es

Este caso es muy común. Se tiene una clase útil, y otra que es casi igual, salvo por un método:

```java
class Documento {
    public String leer() { ... }

    public void escribir(String texto) { ... }
}

class DocumentoAntiguo extends Documento {
    @Override
    public void escribir(String texto) {
        throw new IllegalStateException("no se puede escribir");
    }
}
```

En castellano suena bien: un documento antiguo es un documento. Pero en el programa, ser un `Documento` significa que se puede escribir en él, y este no. Quien reciba una lista de documentos para corregirlos se va a encontrar con la sorpresa, y va a terminar agregando un `instanceof DocumentoAntiguo` en todas partes. Con eso se pierde también el primer principio.

La salida es que cada tipo prometa solo lo que puede cumplir:

```uml
interface Legible
  + leer(): String

interface Editable
  + escribir(texto: String)

class DocumentoAntiguo
class Documento

Legible <|-- Editable
Legible <|.. DocumentoAntiguo
Editable <|.. Documento
fila: Legible
fila: DocumentoAntiguo Editable
fila: Documento
```

Quien solo lee recibe un `Legible`, y sirven los dos. Quien corrige pide un `Editable`, y el compilador no deja pasarle uno antiguo. El error pasó de aparecer al ejecutar a no poder escribirse.

```pip
idea: Cuando una subclase no puede cumplir algo, revisa qué prometió la superclase. Casi siempre prometió de más.
```

## Arreglar la alcancía

Aquí hay dos caminos. Uno es que no haya herencia. El otro es cambiar la promesa de la superclase por una que las dos puedan cumplir:

```java
/** Guarda las que quepan y devuelve las que no. */
public int meter(int cuantas) { ... }
```

Una alcancía sin límite devuelve siempre 0. Ahora `traspasar` sabe que puede sobrar algo, porque está en el contrato, y tiene que decidir qué hacer con eso.

> [!TIP]
> Antes de escribir `extends`, no preguntes solo si «es un». Pregunta si **se puede usar en todos los lugares** donde se usa la superclase.

```quiz
question: "Reloj tiene un método hora() que devuelve un número entre 0 y 23. ¿Cuál subclase rompe la promesa?"
options:
  - RelojAtomico, que calcula la hora con más precisión
  - RelojDePrueba, que devuelve siempre 15
  - RelojInfantil, que devuelve un número entre 1 y 12
  - RelojConAlarma, que además tiene un método programar
answer: 2
explain: Para quien usa un Reloj, las 3 y las 15 son distintas, y con RelojInfantil dejaron de serlo. RelojDePrueba no sirve para saber la hora, pero cumple lo que el método promete.
```

```quiz
question: "Un método recibe un Animal y parte con if (a instanceof Pez) return;. ¿Qué indica eso?"
options:
  - Que Pez probablemente no puede cumplir algo que Animal promete
  - Que falta un else
  - Que Pez debería ser abstracta
  - Nada, es la forma normal de usar polimorfismo
answer: 0
explain: Tener que excluir a una subclase es la señal de que no se puede usar como la superclase. Conviene revisar qué promete Animal, y mover ese método a un tipo más específico.
```
