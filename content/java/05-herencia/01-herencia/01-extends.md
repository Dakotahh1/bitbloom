---
title: extends y super
minutes: 20
---

Una empresa tiene empleados con nombre y sueldo base, y gerentes que además reciben un bono. Si escribes dos clases separadas, el nombre, el sueldo y sus métodos quedan repetidos, y cada corrección hay que hacerla dos veces. Con **herencia**, `Gerente` se define a partir de `Empleado` y solo agrega lo que tiene de distinto:

```java run
class Empleado {
    private String nombre;
    private int sueldoBase;

    public Empleado(String nombre, int sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    public String getNombre() {
        return nombre;
    }

    public int sueldo() {
        return sueldoBase;
    }
}

class Gerente extends Empleado {
    private int bono;

    public Gerente(String nombre, int sueldoBase, int bono) {
        super(nombre, sueldoBase);
        this.bono = bono;
    }

    @Override
    public int sueldo() {
        return super.sueldo() + bono;
    }
}

public class Main {
    public static void main(String[] args) {
        Empleado e = new Empleado("Luis", 900000);
        Gerente g = new Gerente("Ana", 1500000, 400000);
        System.out.println(e.getNombre() + ": " + e.sueldo());
        System.out.println(g.getNombre() + ": " + g.sueldo());
    }
}
```

```output
Luis: 900000
Ana: 1900000
```

- `Gerente extends Empleado` dice que un gerente **es un** empleado, con todo lo que eso trae: tiene nombre, sueldo base y el método `getNombre`, sin escribirlos de nuevo. `Empleado` es la **superclase** y `Gerente` la **subclase**.
- El constructor de `Gerente` llama primero al de `Empleado` con `super(...)`, que tiene que ser su primera línea. La parte heredada la arma su propia clase.
- `Gerente` **sobrescribe** `sueldo`: escribe su propia versión, con la misma firma. Dentro, `super.sueldo()` llama a la versión de `Empleado` para no repetir el cálculo.

## Lo privado no se hereda a la vista

Un gerente tiene un `sueldoBase`, pero el código de `Gerente` no puede escribir `sueldoBase`: es `private` de `Empleado`. Para llegar a él usa los métodos públicos, como hizo con `super.sueldo()`.

Si quieres que las subclases sí lo vean, existe `protected`: visible para la clase, sus subclases y su paquete. Úsalo con cuidado, porque cualquier subclase podría dejar el atributo en un estado inválido. Lo más seguro sigue siendo `private` con métodos.

## @Override

`@Override` le pide al compilador que revise que el método de verdad sobrescribe uno de la superclase. Si escribes `public int Sueldo()`, con mayúscula, sin `@Override` Java crea un método nuevo y el de la superclase se sigue usando en silencio; con `@Override`, el programa no compila y te muestra el error.

## Todo objeto es un Object

Toda clase que no dice `extends` hereda de `Object`, la raíz de todas las clases de Java. De ahí vienen `toString`, `equals` y `hashCode`, que todo objeto tiene. Por eso escribías `@Override` sobre `toString`: lo estabas sobrescribiendo. En la lección siguiente vas a hacer lo mismo con `equals`.

## ¿Herencia o un atributo?

Usa herencia cuando la frase "un X **es un** Y" tenga sentido: un gerente es un empleado, un camión es un vehículo. Si lo que dices es "un X **tiene un** Y", como un curso que tiene alumnos, la relación es un atributo: eso es **composición**, lo que hiciste en el módulo de objetos.

En un diagrama de clases, la herencia se dibuja con una flecha de punta triangular hueca, desde la subclase hacia la superclase:

```text
+-------------------------+
| Empleado                |
+-------------------------+
| - nombre: String        |
| - sueldoBase: int       |
+-------------------------+
| + sueldo(): int         |
+-------------------------+
            ^
            |
+-------------------------+
| Gerente                 |
+-------------------------+
| - bono: int             |
+-------------------------+
| + sueldo(): int         |
+-------------------------+
```

En los diagramas, lo `protected` se marca con `#`: es más visible que lo privado, que lleva `-`, y menos que lo público, que lleva `+`.

Java permite heredar de una sola clase. Una clase marcada `final`, como `String`, no se puede extender.

```quiz
question: Una subclase tiene un constructor sin super(...). La superclase solo tiene el constructor Empleado(String nombre, int sueldo). ¿Qué pasa?
options:
  - Java llama a super() sin argumentos, que no existe, y el programa no compila
  - Los atributos heredados quedan en null y 0
  - Java copia el constructor de la superclase
  - Compila, pero el programa se detiene al crear el objeto
answer: 0
explain: Si no escribes super(...), Java intenta llamar a super() sin argumentos. Como Empleado no tiene un constructor vacío, javac rechaza el programa.
```
