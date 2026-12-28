---
title: Buscar rápido
minutes: 15
---

Para saber si un número está en una lista, `contains` la recorre desde el principio hasta encontrarlo. Con 100 elementos da lo mismo; con 10 millones, cada búsqueda revisa en promedio 5 millones. Si los datos están ordenados, hay una forma mucho más rápida.

## Búsqueda binaria

Es lo que haces al buscar una palabra en un diccionario de papel: abres por la mitad, ves si la palabra está antes o después, y descartas la mitad que no sirve. Con cada pregunta, los candidatos se reducen a la mitad:

```java run
public class Main {
    static int buscar(int[] v, int x) {
        int ini = 0;
        int fin = v.length - 1;
        while (ini <= fin) {
            int medio = (ini + fin) / 2;
            if (v[medio] == x) {
                return medio;
            } else if (v[medio] < x) {
                ini = medio + 1;
            } else {
                fin = medio - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] v = {3, 8, 15, 21, 30, 42, 57, 64, 79, 90};
        System.out.println(buscar(v, 42));
        System.out.println(buscar(v, 10));
    }
}
```

```output
5
-1
```

`ini` y `fin` marcan la parte donde todavía puede estar `x`. Si el del medio es menor, `x` solo puede estar a la derecha; si es mayor, a la izquierda. Cuando `ini` pasa a `fin`, no quedan candidatos.

```pip
idea: Con los datos ordenados, mirar el del medio descarta la mitad de una vez.
question: Buscas el 57 y el del medio es 30. ¿Dónde sigues?
options:
  - En la mitad izquierda
  - En la mitad derecha
  - En cualquiera de las dos
answer: 1
explain: A la izquierda del 30 son todos más chicos que 30.
```

¿Cuánto ahorra? Cada paso divide por 2, así que con 1.000 elementos bastan unas 10 preguntas, y con un millón, unas 20. Una búsqueda que revisa uno por uno haría hasta un millón.

La condición es que los datos estén ordenados: en un arreglo desordenado, descartar una mitad podría botar justo el número buscado.

## Ya viene hecha

`Arrays.binarySearch(v, x)` y `Collections.binarySearch(lista, x)` hacen esta búsqueda. Entregan la posición si encuentran el valor, y un número negativo si no:

```java run
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;

public class Main {
    public static void main(String[] args) {
        int[] v = {42, 7, 19, 3};
        Arrays.sort(v);
        System.out.println(Arrays.toString(v));
        System.out.println(Arrays.binarySearch(v, 19));

        ArrayList<String> ramos = new ArrayList<>();
        ramos.add("Física");
        ramos.add("Álgebra");
        ramos.add("Cálculo");
        Collections.sort(ramos);
        System.out.println(Collections.binarySearch(ramos, "Física") >= 0);
    }
}
```

```output
[3, 7, 19, 42]
2
true
```

## Elegir dónde guardar

Ordenar cuesta, así que la búsqueda binaria conviene cuando ordenas una vez y buscas muchas veces. Muchas veces la mejor decisión es otra estructura:

| Guardas en | Buscar un elemento | Recorrer en orden |
| --- | --- | --- |
| `ArrayList` | revisa uno por uno | en el orden en que llegaron |
| `ArrayList` ordenada | búsqueda binaria | ordenado |
| `HashSet` o `HashMap` | directo, el más rápido | sin orden |
| `TreeSet` o `TreeMap` | casi directo | ordenado |

Las colecciones `Tree` también responden preguntas de orden: `first()` y `last()` entregan el menor y el mayor de un `TreeSet`, y `floor(x)` y `ceiling(x)`, el más cercano a `x` por debajo y por arriba:

```java run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> horas = new TreeSet<>();
        horas.add(9);
        horas.add(13);
        horas.add(17);
        System.out.println(horas.first() + " " + horas.last());
        System.out.println(horas.ceiling(10));
        System.out.println(horas.floor(16));
    }
}
```

```output
9 17
13
13
```

Si los buses salen a las 9, a las 13 y a las 17, y llegas al terminal a las 10, `ceiling(10)` te dice que el siguiente sale a las 13.

```pip
idea: Antes de escribir tu propia búsqueda, mira si otra colección ya responde esa pregunta.
```

```quiz
question: Un arreglo ordenado tiene 1.024 elementos. ¿Cuántas comparaciones hace como máximo la búsqueda binaria?
options:
  - Unas 11
  - 512
  - 1.024
  - Unas 100
answer: 0
explain: Cada comparación deja la mitad de los candidatos, y 1.024 se puede dividir por 2 diez veces hasta llegar a 1. Con la última comparación, son unas 11 en el peor caso.
```
