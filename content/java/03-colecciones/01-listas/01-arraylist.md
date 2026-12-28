---
title: ArrayList
minutes: 15
---

Un arreglo tiene un tamaño fijo: si no sabes cuántos datos van a llegar, tienes que adivinar un máximo y llevar la cuenta de cuántas posiciones usaste, como en el carro de compras del módulo anterior. Un `ArrayList` es una lista que crece sola y lleva esa cuenta por ti.

```java run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> ramos = new ArrayList<>();
        ramos.add("Cálculo");
        ramos.add("Programación");
        ramos.add("Física");
        System.out.println(ramos);
        System.out.println(ramos.size());
        System.out.println(ramos.get(1));

        ramos.set(2, "Química");
        ramos.remove(0);
        System.out.println(ramos);
        System.out.println(ramos.contains("Física"));
    }
}
```

```output
[Cálculo, Programación, Física]
3
Programación
[Programación, Química]
false
```

- `ArrayList<String>` se lee "lista de textos". El tipo entre `<>` dice qué guarda, y en el `new` se puede dejar vacío porque Java lo deduce.
- Se importa con `import java.util.ArrayList;`, como `Scanner`.
- Una lista se puede mostrar directo con `println`: tiene su propio `toString`.

## Lo que se puede hacer con una lista

| Método | Hace |
| --- | --- |
| `add(x)` | agrega `x` al final |
| `add(i, x)` | agrega `x` en la posición `i` y corre el resto |
| `get(i)` | entrega el elemento en la posición `i` |
| `set(i, x)` | reemplaza el elemento en la posición `i` |
| `remove(i)` | quita el elemento en la posición `i`, corre el resto y entrega el que quitó |
| `remove(x)` | quita la primera aparición de `x` |
| `size()` | cuántos elementos tiene |
| `contains(x)` | si `x` está |
| `indexOf(x)` | la posición de `x`, o `-1` si no está |
| `isEmpty()` y `clear()` | si está vacía, y vaciarla |

Las posiciones parten en 0, como en un arreglo, y pedir una que no existe detiene el programa con un `IndexOutOfBoundsException`.

```pip
idea: "`add` en una posición corre a los demás y la lista crece. `set` reemplaza al que estaba."
question: Una lista tiene [a, b, c]. ¿Cómo queda después de add(1, x)?
options:
  - "[x, a, b, c]"
  - "[a, x, b, c]"
  - "[a, x, c]"
answer: 1
explain: x entra en la posición 1 y los siguientes se corren. Con set quedaría [a, x, c].
```

Para mostrar una lista de textos con otro formato, `String.join(" - ", ramos)` une sus elementos con el separador que elijas: `Cálculo - Programación - Física`.

## Listas de números

Una lista solo guarda objetos, así que `ArrayList<int>` no compila. Para cada tipo primitivo hay una clase que lo envuelve: `Integer` para `int`, `Double` para `double`, `Character` para `char` y `Boolean` para `boolean`. Java convierte de uno a otro solo:

```java run
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> numeros = new ArrayList<>();
        while (sc.hasNextInt()) {
            numeros.add(sc.nextInt());
        }
        int suma = 0;
        for (int n : numeros) {
            suma += n;
        }
        System.out.println(numeros.size() + " números, suma " + suma);
    }
}
```

Lee números hasta que se acaben, sin saber de antemano cuántos son. Pruébalo y termina con **Fin de datos**.

## Dos trampas con Integer

La primera: con una lista de enteros, `remove(1)` quita la **posición** 1, no el número 1. Para quitar un valor, envuélvelo:

```java run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> v = new ArrayList<>();
        v.add(10);
        v.add(20);
        v.add(30);
        v.remove(1);
        System.out.println(v);
        v.remove(Integer.valueOf(10));
        System.out.println(v);
    }
}
```

```output
[10, 30]
[30]
```

La segunda: dos `Integer` son objetos, y `==` compara si son el mismo objeto. Con números chicos parece funcionar, porque Java reutiliza los objetos de -128 a 127, pero con números más grandes falla:

```java run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>();
        a.add(1000);
        a.add(1000);
        System.out.println(a.get(0) == a.get(1));
        System.out.println(a.get(0).equals(a.get(1)));
    }
}
```

```output
false
true
```

Para comparar valores que salen de una lista, usa `equals`, o guárdalos antes en un `int`.

```pip
idea: Los números de una lista son objetos. Compáralos con `equals`, o guárdalos antes en un `int`.
```

## Arreglo o lista

| | Arreglo | `ArrayList` |
| --- | --- | --- |
| Tamaño | fijo | crece y se achica |
| Largo | `v.length` | `lista.size()` |
| Leer y cambiar | `v[i]`, `v[i] = x` | `lista.get(i)`, `lista.set(i, x)` |
| Tipos primitivos | sí, `int[]` | no, `ArrayList<Integer>` |

Cuando la cantidad de datos se conoce y no cambia, como las seis caras de un dado o una matriz, un arreglo es más simple. Cuando los datos llegan y se van, usa una lista.

También vas a ver la lista declarada como `List<String> ramos = new ArrayList<>();`. `List` describe lo que puede hacer cualquier lista, y funciona igual; en el módulo de interfaces vas a ver por qué se escribe así.

```quiz
question: Una lista tiene [5, 1, 3]. ¿Qué queda después de lista.remove(1)?
options:
  - "[5, 3]"
  - "[1, 3]"
  - "[5, 1]"
  - "[3]"
answer: 0
explain: Con un int, remove quita la posición. La posición 1 tiene el 1, así que queda [5, 3]. Para quitar el valor 1 se escribe remove(Integer.valueOf(1)).
```
