---
title: Polimorfismo
minutes: 20
---

Como un gerente es un empleado, una variable de tipo `Empleado` puede apuntar a un `Gerente`. Y cuando le pides el sueldo, responde el gerente, con su propia versión del método:

```java run
import java.util.ArrayList;

class Empleado {
    protected String nombre;
    private int sueldoBase;

    public Empleado(String nombre, int sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    public int sueldo() {
        return sueldoBase;
    }

    @Override
    public String toString() {
        return nombre + ": $" + sueldo();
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

class Practicante extends Empleado {
    public Practicante(String nombre) {
        super(nombre, 300000);
    }

    @Override
    public String toString() {
        return nombre + " (práctica): $" + sueldo();
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Empleado> planilla = new ArrayList<>();
        planilla.add(new Empleado("Luis", 900000));
        planilla.add(new Gerente("Ana", 1500000, 400000));
        planilla.add(new Practicante("Pip"));
        int total = 0;
        for (Empleado e : planilla) {
            System.out.println(e);
            total += e.sueldo();
        }
        System.out.println("Total: $" + total);
    }
}
```

```output
Luis: $900000
Ana: $1900000
Pip (práctica): $300000
Total: $3100000
```

El ciclo trata a todos como `Empleado` y llama a `sueldo()` sin preguntar qué son. Cada objeto responde con el método de su propia clase: eso es el **polimorfismo**, "muchas formas". El `toString` de `Empleado` también llama a `sueldo()`, y para Ana esa llamada usa la versión de `Gerente`.

La ventaja aparece cuando el programa crece: si mañana agregas `Vendedor extends Empleado`, el ciclo de la planilla sigue igual, sin un `if` nuevo.

## Lo que se puede llamar depende de la variable

Con `Empleado e = new Gerente(...)`, solo puedes llamar a los métodos que existen en `Empleado`. Si `Gerente` tiene un `getBono()`, `e.getBono()` no compila: el compilador solo sabe que `e` es un empleado. Para usar lo propio de un gerente, primero pregunta qué es con `instanceof`:

```java run
class Empleado {
    public int sueldo() {
        return 900000;
    }
}

class Gerente extends Empleado {
    public int getBono() {
        return 400000;
    }
}

public class Main {
    public static void main(String[] args) {
        Empleado[] equipo = {new Empleado(), new Gerente()};
        for (Empleado e : equipo) {
            if (e instanceof Gerente g) {
                System.out.println("Gerente con bono " + g.getBono());
            } else {
                System.out.println("Empleado");
            }
        }
    }
}
```

```output
Empleado
Gerente con bono 400000
```

`e instanceof Gerente g` pregunta si `e` es un gerente y, si lo es, te lo entrega en la variable `g` con el tipo `Gerente`. En código más antiguo vas a ver la forma larga, `Gerente g = (Gerente) e;` dentro del `if`. Convertir a una clase que el objeto no es detiene el programa con un `ClassCastException`, por eso siempre se pregunta antes.

Si te encuentras escribiendo muchos `instanceof`, suele ser señal de que ese comportamiento debería ser un método sobrescrito en cada subclase.

## Sobrecarga y sobrescritura

| | Sobrecarga | Sobrescritura |
| --- | --- | --- |
| Qué es | varios métodos con el mismo nombre y distintos parámetros | una subclase reemplaza un método de la superclase |
| Firma | cambian los parámetros | la misma firma |
| Se decide | al compilar, por los argumentos | al ejecutar, por la clase del objeto |

## equals y hashCode

El `equals` que todo objeto hereda de `Object` compara referencias, como `==`. Por eso `contains`, `remove` y `indexOf` de una lista no encontraban un producto igual a otro: buscaban el mismo objeto. Para comparar por contenido, sobrescribe `equals`:

```java run
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Objects;

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Punto otro)) {
            return false;
        }
        return x == otro.x && y == otro.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Punto> ruta = new ArrayList<>();
        ruta.add(new Punto(1, 2));
        System.out.println(ruta.contains(new Punto(1, 2)));

        HashSet<Punto> visitados = new HashSet<>();
        visitados.add(new Punto(3, 4));
        visitados.add(new Punto(3, 4));
        System.out.println(visitados.size());
    }
}
```

```output
true
1
```

- `equals` recibe un `Object`, porque así está declarado en `Object`. Si recibiera un `Punto`, sería un método nuevo y no lo usaría nadie.
- `hashCode` entrega un número calculado a partir de los mismos datos que compara `equals`. Los `HashSet` y `HashMap` lo usan para saber dónde guardar cada objeto, y dos objetos iguales deben tener el mismo `hashCode`. Si sobrescribes `equals` y olvidas `hashCode`, un `HashSet` puede guardar dos puntos iguales. `Objects.hash` lo calcula por ti.

```quiz
question: Tienes Empleado e = new Gerente("Ana", 1500000, 400000); y Gerente sobrescribe sueldo(). ¿Qué versión se ejecuta con e.sueldo()?
options:
  - La de Empleado, porque la variable es de tipo Empleado
  - La de Gerente, porque el objeto es un Gerente
  - Las dos, una después de la otra
  - Ninguna, no compila
answer: 1
explain: El método que se ejecuta lo decide la clase del objeto, al momento de ejecutar. El tipo de la variable solo decide qué métodos se pueden llamar.
```
