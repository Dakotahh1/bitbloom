---
title: Polimorfismo
minutes: 18
---

Como un gerente es un empleado, una variable de tipo `Empleado` puede apuntar a un `Gerente`. Y cuando le pides el sueldo, responde el gerente, con su propia versión del método:

```java run
import java.util.ArrayList;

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
        return getNombre() + " (práctica): $" + sueldo();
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

El ciclo trata a todos como `Empleado` y llama a `sueldo()` sin preguntar qué son. Cada objeto responde con el método de su propia clase: eso es el **polimorfismo**, "muchas formas".

```pip
idea: Tratas a todos como su superclase, y cada objeto responde a su manera. Por eso el ciclo no pregunta qué es cada uno.
question: Agregas una clase Vendedor que extiende a Empleado. ¿Qué cambia en el ciclo?
options:
  - Hay que agregar un if
  - Nada
  - Hay que hacer otro ciclo
answer: 1
explain: El ciclo pide el sueldo, y un vendedor sabe responder.
```

La ventaja aparece cuando el programa crece: si mañana agregas `Vendedor extends Empleado`, el ciclo de la planilla sigue igual, sin un `if` nuevo.

## Dos que deciden: el compilador y el objeto

En `Empleado e = new Gerente(...)` hay dos tipos, el de la variable y el del objeto, y cada uno decide algo distinto:

- Al **compilar**, javac mira el tipo de la variable. `e.sueldo()` se acepta porque `Empleado` tiene un método `sueldo`.
- Al **ejecutar**, Java mira el objeto. Busca `sueldo` en su clase, `Gerente`, y si no estuviera seguiría subiendo por la jerarquía hasta encontrarlo.

Lo mismo pasa dentro de los métodos heredados. `toString` está escrito en `Empleado` y llama a `sueldo()`. Para Ana, esa llamada usa la versión de `Gerente`, porque el objeto que está respondiendo es un gerente. Así, una superclase puede escribir un procedimiento completo y dejar que cada subclase cambie solo un paso.

```pip
idea: El tipo de la variable decide qué puedes llamar. El objeto decide qué versión responde.
question: Gerente tiene getBono() y Empleado no. Con Empleado e = new Gerente(...), ¿qué pasa con e.getBono()?
options:
  - Entrega el bono
  - No compila
  - Entrega 0
answer: 1
explain: El compilador mira la variable, y en Empleado ese método no existe.
```

## Dónde aparece

- **Colecciones**: una lista de `Empleado` guarda cualquier tipo de empleado.
- **Parámetros**: un método `pagar(Empleado e)` sirve para todos los que existen y para los que se escriban después.
- **Lo que devuelve un método**: `Empleado mejorPagado()` puede entregar un gerente.

La otra dirección no funciona: `Gerente g = new Empleado(...)` no compila, porque un empleado cualquiera no es un gerente.

## Sobrecarga y sobrescritura

Se parecen en el nombre y son distintas en todo lo demás:

| | Sobrecarga | Sobrescritura |
| --- | --- | --- |
| Qué es | varios métodos con el mismo nombre y distintos parámetros | una subclase reemplaza un método de la superclase |
| Firma | cambian los parámetros | la misma firma |
| Se decide | al compilar, por los argumentos | al ejecutar, por la clase del objeto |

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

```quiz
question: Una subclase escribe public int sueldo(int horas) y la superclase tiene public int sueldo(). ¿Qué hizo la subclase?
options:
  - Sobrescribió sueldo, y la versión anterior desaparece
  - Lo sobrecargó, y ahora tiene los dos
  - Un error de compilación
  - Nada, porque el nombre ya existía
answer: 1
explain: Los parámetros son distintos, así que es otro método. El sueldo() heredado sigue ahí. Con @Override, el compilador habría avisado que ese método no sobrescribe a ninguno.
```
