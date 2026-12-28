---
title: Tres miradas a una clase
minutes: 15
---

Pregunta qué es un casillero y puedes recibir tres respuestas correctas:

- «Lo que guarda las cosas de un socio y solo se abre con su código.»
- «Algo a lo que le puedo pedir `ocupar`, `abrir` y `estaLibre`.»
- «Un `String` y un `int`, con un `if` que cuenta los fallos.»

Martin Fowler, autor de varios libros de diseño, les puso nombre a esas miradas:

| Perspectiva | Un objeto es | Etapa | Se expresa en |
| --- | --- | --- | --- |
| Conceptual | un conjunto de responsabilidades | análisis | palabras |
| Especificación | un conjunto de métodos que otros pueden llamar | diseño | UML, interfaces |
| Implementación | datos y código | programación | Java |

## La misma clase tres veces

Un curso necesita calcular promedios a medida que llegan las notas.

**Conceptual.** Un promedio recibe notas de a una y en cualquier momento sabe cuánto vale. Sin notas, vale 0.

**Especificación.** Se decide cómo se le habla:

```uml
interface Promedio
  + agregar(nota: double)
  + valor(): double
```

**Implementación.** Recién aquí se elige cómo hacerlo, y hay más de una manera:

```java run
import java.util.ArrayList;

interface Promedio {
    void agregar(double nota);

    double valor();
}

class PromedioConLista implements Promedio {
    private ArrayList<Double> notas = new ArrayList<>();

    @Override
    public void agregar(double nota) {
        notas.add(nota);
    }

    @Override
    public double valor() {
        double suma = 0;
        for (double n : notas) {
            suma += n;
        }
        return notas.isEmpty() ? 0 : suma / notas.size();
    }
}

class PromedioConSuma implements Promedio {
    private double suma;
    private int cuantas;

    @Override
    public void agregar(double nota) {
        suma += nota;
        cuantas++;
    }

    @Override
    public double valor() {
        return cuantas == 0 ? 0 : suma / cuantas;
    }
}

public class Main {
    static void probar(Promedio p) {
        p.agregar(6);
        p.agregar(4.5);
        p.agregar(6);
        System.out.println(p.valor());
    }

    public static void main(String[] args) {
        probar(new PromedioConLista());
        probar(new PromedioConSuma());
    }
}
```

```output
5.5
5.5
```

Desde las dos primeras miradas son lo mismo. Desde la tercera son muy distintas: una guarda todas las notas y puede llegar a borrar la peor, y la otra ocupa siempre el mismo espacio. Elegir entre ellas es una decisión de implementación, y se puede cambiar después sin avisarle a nadie.

```pip
idea: Si cambias cómo está hecha una clase y nadie más se entera, la separación quedó bien.
question: ¿Cuál de estas frases es una especificación?
options:
  - Un promedio guarda la suma y cuántas notas van
  - Tiene un método para agregar una nota y otro que entrega el promedio
  - Sirve para saber cómo le va a un curso
answer: 1
explain: Dice qué se le puede pedir, sin contar cómo lo hace.
```

## Para qué sirve separarlas

**Para conversar.** Con quien encarga el programa se habla de responsabilidades. Decirle que «el gimnasio es un `HashMap`» no ayuda a saber si se entendió el problema.

**Para partir en orden.** Si lo primero que escribes de una clase son sus atributos, empezaste por la última mirada. Prueba al revés: primero di para qué existe, después escribe los métodos que otros van a llamar y al final piensa qué necesita guardar.

**Para trabajar con otros.** Quien usa una clase debería necesitar solo la segunda mirada. Dos personas que acuerdan una especificación pueden trabajar al mismo tiempo, una escribiendo la clase y la otra el código que la usa.

> [!TIP]
> Haz la prueba con una frase: «esta clase se encarga de…». Si necesitas más de una frase, o aparece un «y además», quizás son dos clases.

```quiz
question: "¿A qué perspectiva pertenece la frase «la cola guarda los pacientes en un LinkedList»?"
options:
  - Conceptual
  - Especificación
  - Implementación
  - A las tres
answer: 2
explain: Dice con qué estructura está hecha. La mirada conceptual diría que atiende en orden de llegada, y la especificación, que tiene llegar(p) y atender().
```

```quiz
question: PromedioConLista se cambia por PromedioConSuma. ¿Qué parte del método probar hay que modificar?
options:
  - Las llamadas a agregar
  - El tipo de su parámetro
  - La llamada a valor
  - Ninguna
answer: 3
explain: probar trabaja con la especificación, la interfaz Promedio. Las dos clases la cumplen, así que no se entera del cambio.
```
