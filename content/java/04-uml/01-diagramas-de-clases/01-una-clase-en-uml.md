---
title: Una clase en UML
minutes: 15
---

**UML** es un lenguaje visual para describir sistemas. No es código: es un conjunto de símbolos que todos dibujan igual, así que cualquiera que lo conozca entiende tu diagrama sin que se lo expliques. Sirve para comunicarse:

- contigo, antes de programar, porque corregir un dibujo cuesta mucho menos que corregir diez clases;
- con tu equipo, para repartirse el trabajo sabiendo cómo calzan las partes;
- con quien pide el sistema, para confirmar que se entendió lo que necesita.

Tiene varios tipos de diagramas: de casos de uso, de secuencia, de estados, de actividades, de componentes. En este módulo vas a usar dos, el **diagrama de clases** y el **diagrama de objetos**, que son los que tienen que ver directamente con el código.

## La caja

Una clase es un rectángulo con tres partes: arriba el nombre, al medio los **atributos** y abajo las **operaciones**, que en Java son los métodos. Si los detalles no importan en ese dibujo, basta el nombre.

```uml
class Cafetera
  - agua: int
  - fabricadas: int {static}
  + Cafetera(agua: int)
  + llenar(ml: int)
  + servir(): boolean
  + servir(ml: int): boolean
  + getAgua(): int
  + getFabricadas(): int {static}

class Taza
```

El nombre va con mayúscula y en negrita. Lo demás se escribe al revés que en Java: primero el nombre y después el tipo, separados por dos puntos.

| Java | UML |
| --- | --- |
| `private int agua;` | `- agua: int` |
| `public void llenar(int ml)` | `+ llenar(ml: int)` |
| `public boolean servir(int ml)` | `+ servir(ml: int): boolean` |
| `public Cafetera(int agua)` | `+ Cafetera(agua: int)` |

Una operación que no devuelve nada termina en el paréntesis, sin tipo. Los parámetros siguen la misma regla: `nombre: tipo`, separados por comas.

```pip
idea: En UML va primero el nombre y después el tipo, al revés que en Java.
question: ¿Cómo se escribe private String nombre;?
options:
  - '"- String nombre"'
  - '"- nombre: String"'
  - '"+ nombre: String"'
answer: 1
explain: El signo menos es private. Después van el nombre, los dos puntos y el tipo.
```

`servir` aparece dos veces porque está sobrecargado. Cada versión lleva su propia línea, con sus parámetros.

## Visibilidad

El símbolo de adelante dice quién puede usar ese miembro:

| Símbolo | Java | Quién lo ve |
| --- | --- | --- |
| `+` | `public` | todos |
| `-` | `private` | solo la clase |
| `#` | `protected` | la clase y las que la extienden |

`protected` lo vas a usar en el módulo de herencia. Si una operación no tiene símbolo, se entiende que es pública. En un diseño normal los atributos llevan `-` y las operaciones `+`, salvo los métodos de ayuda que solo usa la propia clase.

## Lo que es de la clase

`fabricadas` y `getFabricadas()` están **subrayados**: son `static`. No pertenecen a una cafetera en particular, sino a la clase completa, y hay uno solo para todas.

## Qué se deja afuera

Un diagrama no es una copia del código. Muestra lo que se necesita para entender el diseño:

- Los getters y setters que no tienen nada especial se suelen omitir.
- Unos puntos suspensivos indican que hay más miembros de los que se dibujaron.
- Las variables locales de un método **nunca** aparecen. Solo van los atributos.

```pip
idea: El diagrama muestra lo que la clase tiene y ofrece, no lo que pasa dentro de sus métodos.
question: ¿Cuál de estos no aparece en un diagrama de clases?
options:
  - Un atributo privado
  - La variable i de un ciclo
  - Un método static
answer: 1
explain: "Es una variable local: solo existe mientras el método trabaja."
```

```quiz
question: ¿Cómo se escribe en UML el método public double promedio(int desde, int hasta)?
options:
  - "+ promedio(int desde, int hasta): double"
  - "+ promedio(desde: int, hasta: int): double"
  - "- promedio(desde: int, hasta: int): double"
  - "+ double promedio(desde, hasta)"
answer: 1
explain: El tipo va siempre después del nombre, tanto en los parámetros como en lo que devuelve, y public se escribe con el signo más.
```

```quiz
question: En un diagrama, la línea - siguiente (de tipo int) está subrayada. ¿Qué significa?
options:
  - Es el atributo más importante de la clase
  - Es una constante
  - Hay un solo valor, compartido por todos los objetos
  - Es la clave que identifica al objeto
answer: 2
explain: Subrayado quiere decir static. El signo menos indica además que es privado, así que en Java es private static int siguiente.
```
