---
title: Variables y tipos
minutes: 15
---

Como en C, en Java cada variable tiene un tipo que se escribe al declararla, y ese tipo no cambia nunca:

```java run
public class Main {
    public static void main(String[] args) {
        int edad = 19;
        double estatura = 1.68;
        boolean estudiante = true;
        char inicial = 'M';
        String nombre = "Martina";
        System.out.println(nombre + " tiene " + edad + " años y mide " + estatura);
        System.out.println("Inicial: " + inicial + ", estudiante: " + estudiante);
    }
}
```

```output
Martina tiene 19 años y mide 1.68
Inicial: M, estudiante: true
```

## Los tipos que más vas a usar

| Tipo | Guarda | Ejemplo |
| --- | --- | --- |
| `int` | enteros de hasta unos 2.100 millones, positivos o negativos | `int puntos = 250;` |
| `long` | enteros mucho más grandes | `long poblacion = 19960000L;` |
| `double` | números con decimales | `double precio = 1990.5;` |
| `boolean` | `true` o `false` | `boolean listo = false;` |
| `char` | un carácter, entre comillas simples | `char letra = 'a';` |
| `String` | un texto, entre comillas dobles | `String ciudad = "Valparaíso";` |

Los cinco primeros son **tipos primitivos**, como los de C. `String` es distinto: es una clase (por eso va con mayúscula) y un texto es un objeto. Lo vas a entender bien cuando veas clases y objetos; por ahora úsalo como un tipo más.

Dos diferencias con C que te van a salvar de errores:

- `boolean` es su propio tipo. No puedes usar `0` o `1` como falso o verdadero.
- Si usas una variable local sin darle valor, el programa no compila. En C obtenías basura; en Java, un error que dice dónde.

Para un valor que no debe cambiar, agrega `final`. Por costumbre, las constantes se escriben en mayúsculas:

```java
final double IVA = 0.19;
```

## Operadores

`+`, `-`, `*`, `/` y `%` funcionan como en C, con la misma trampa: entre dos enteros, `/` es división entera.

```java run
public class Main {
    public static void main(String[] args) {
        int a = 7;
        int b = 2;
        System.out.println(a / b);
        System.out.println(a % b);
        System.out.println(a / 2.0);
        System.out.println((double) a / b);
        System.out.println((int) 3.99);
    }
}
```

```output
3
1
3.5
3.5
3
```

`(double) a` convierte `a` antes de dividir, así que la división ya es con decimales. `(int) 3.99` corta los decimales sin redondear. También existen `++`, `--`, `+=` y compañía, como en C.

```pip
idea: Si los dos números son enteros, la división bota los decimales. Basta que uno sea `double` para conservarlos.
question: ¿Qué queda en x con double x = 5 / 2;?
options:
  - "2.5"
  - "2.0"
  - No compila
answer: 1
explain: Primero se calcula 5 / 2, entre enteros, y da 2. Recién después se guarda como double.
```

Java no te deja guardar un `double` en un `int` sin avisar, porque perderías los decimales: `int x = 3.5;` no compila. Si de verdad quieres cortar los decimales, escribe la conversión: `int x = (int) 3.5;`.

## La clase Math

`Math` trae las funciones matemáticas de siempre. No hace falta importarla:

```java run
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.sqrt(16));
        System.out.println(Math.pow(2, 10));
        System.out.println(Math.abs(-7));
        System.out.println(Math.max(4, 9));
        System.out.println(Math.round(2.6));
    }
}
```

```output
4.0
1024.0
7
9
3
```

`Math.sqrt` y `Math.pow` siempre entregan un `double`, aunque el resultado sea entero. `Math.round` redondea al entero más cercano y entrega un `long`. `Math.max` tiene su pareja, `Math.min`, que entrega el menor de los dos. También está `Math.PI`.

## Textos que se unen con +

Con `+`, un texto se une con lo que venga después. Java lee de izquierda a derecha, y eso tiene una trampa:

```java run
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 3;
        System.out.println("Suma: " + a + b);
        System.out.println("Suma: " + (a + b));
        System.out.println(a + b + " es la suma");
    }
}
```

```output
Suma: 53
Suma: 8
8 es la suma
```

En la primera línea, `"Suma: " + a` ya es un texto, y después se le pega `b`. Los paréntesis hacen la suma primero.

```pip
idea: Después de un texto, `+` une en vez de sumar. Si lo que quieres es la suma, ponla entre paréntesis.
question: '¿Qué muestra System.out.println("Total: " + 2 + 3);?'
options:
  - "Total: 5"
  - "Total: 23"
  - "5"
answer: 1
explain: El texto se une con el 2 y después con el 3. Para sumarlos habría que escribir (2 + 3).
```

## Algunos métodos de String

Un `String` trae métodos que se llaman con un punto:

| Método | Entrega |
| --- | --- |
| `s.length()` | cuántos caracteres tiene |
| `s.charAt(i)` | el carácter en la posición `i`, contando desde 0 |
| `s.toUpperCase()` y `s.toLowerCase()` | el texto en mayúsculas o en minúsculas |
| `s.substring(i, j)` | el pedazo desde la posición `i` hasta antes de `j` |

```java run
public class Main {
    public static void main(String[] args) {
        String ramo = "Programación";
        System.out.println(ramo.length());
        System.out.println(ramo.charAt(0));
        System.out.println(ramo.toUpperCase());
        System.out.println(ramo.substring(0, 7));
    }
}
```

```output
12
P
PROGRAMACIÓN
Program
```

Ninguno cambia el texto original: entregan uno nuevo. En Java los `String` no se pueden modificar.

```quiz
question: ¿Qué muestra System.out.println(10 / 4 * 2.0);?
options:
  - "5.0"
  - "4.0"
  - "4"
  - "5"
answer: 1
explain: 10 / 4 es una división entera y da 2. Después, 2 * 2.0 se calcula con decimales y da 4.0.
```
