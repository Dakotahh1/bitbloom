---
title: Conversiones y precisión
minutes: 15
---

En Java cada tipo de número ocupa siempre lo mismo, sin importar el computador. En C eso dependía del compilador.

| Tipo | Bits | Guarda |
| --- | --- | --- |
| `byte` | 8 | enteros de -128 a 127 |
| `short` | 16 | enteros de -32.768 a 32.767 |
| `int` | 32 | enteros hasta unos 2.100 millones |
| `long` | 64 | enteros hasta unos 9 trillones |
| `float` | 32 | decimales, con unas 7 cifras |
| `double` | 64 | decimales, con unas 15 cifras |

Casi siempre vas a usar `int` y `double`. `byte` y `short` sirven para ahorrar memoria cuando guardas millones de números chicos.

## De menor a mayor: Java convierte solo

Un tipo cabe sin problemas en los que están a su derecha: `byte`, `short`, `int`, `long`, `float`, `double`. En esa dirección la conversión es automática y se llama **promoción**. También ocurre en las operaciones: si los operandos son de tipos distintos, el menor se convierte al mayor, y el resultado es del tipo mayor.

```java run
public class Main {
    public static void main(String[] args) {
        int cajas = 12;
        double peso = cajas;
        System.out.println(peso);
        System.out.println(cajas / 5);
        System.out.println(cajas / 5.0);
    }
}
```

```output
12.0
2
2.4
```

## De mayor a menor: hay que pedirlo

Al revés se puede perder información, así que Java te obliga a escribir la conversión, con el tipo entre paréntesis. Se llama **casting**. De un decimal a un entero se cortan los decimales, y un entero que no cabe se guarda mal, sin ningún aviso:

```java run
public class Main {
    public static void main(String[] args) {
        System.out.println((int) 7.9);
        System.out.println((byte) 100);
        System.out.println((byte) 200);
        int tope = 2147483647;
        System.out.println(tope + 1);
        System.out.println((long) tope + 1);
    }
}
```

```output
7
100
-56
-2147483648
2147483648
```

Un `byte` llega hasta 127. Al pasarse da la vuelta y sigue contando desde -128, y por eso 200 termina en -56. A un `int` que se desborda le ocurre lo mismo: el siguiente del máximo es el mínimo.

El casting se aplica antes que `+`, `-`, `*` y `/`, así que importa mucho dónde lo pones:

```java run
public class Main {
    public static void main(String[] args) {
        int puntos = 10;
        int partidos = 4;
        System.out.println(puntos / partidos);
        System.out.println((double) puntos / partidos);
        System.out.println((double) (puntos / partidos));
    }
}
```

```output
2
2.5
2.0
```

En la segunda línea se convierte solo `puntos`, y `partidos` se promueve para poder dividir. En la tercera, los paréntesis hacen primero la división entera, y cuando llega la conversión ya se perdió la mitad.

```pip
idea: "Importa dónde va el casting: `(double) a / b` convierte antes de dividir. `(double) (a / b)` llega tarde."
question: ¿Cuánto da (double) (7 / 2)?
options:
  - "3.0"
  - "3.5"
  - "4.0"
answer: 0
explain: El paréntesis hace primero la división entera, que da 3. Después lo convierte.
```

## Dos errores de compilación típicos

Los cálculos con `byte` y `short` se hacen como `int`. Por eso esto no compila, aunque 30 quepa de sobra:

```java run error
public class Main {
    public static void main(String[] args) {
        byte a = 10;
        byte b = 20;
        byte c = a + b;
        System.out.println(c);
    }
}
```

`a + b` es un `int`, y guardarlo en un `byte` es ir de mayor a menor. Se arregla con `byte c = (byte) (a + b);`.

El otro caso es `float f = 2.5;`. Un número con decimales es un `double`, que no cabe en un `float`. Se escribe `2.5f`, con una `f` al final.

## Los decimales no son exactos

Las operaciones entre enteros son exactas. Con decimales no siempre: así como 1/3 no se puede escribir completo con cifras decimales, 0.1 no se puede guardar completo en binario. El error es mínimo, pero se acumula:

```java run
public class Main {
    public static void main(String[] args) {
        double suma = 0;
        for (int i = 0; i < 10; i++) {
            suma += 0.1;
        }
        System.out.println(suma);
        System.out.println(suma == 1.0);
        System.out.println(Math.abs(suma - 1.0) < 0.000001);
    }
}
```

```output
0.9999999999999999
false
true
```

Por eso dos `double` no se comparan con `==`. Se pregunta si la distancia entre ellos es más chica que una tolerancia que tú eliges. Y si trabajas con plata, usa enteros: en pesos chilenos no hay decimales que perder.

```pip
idea: No compares decimales con `==`. Pregunta si la distancia entre los dos es muy chica.
question: ¿Qué revisa Math.abs(a - b) < 0.001?
options:
  - Que a sea menor que b
  - Que estén a menos de una milésima
  - Que sean idénticos
answer: 1
explain: Math.abs quita el signo, así que da lo mismo cuál sea el mayor.
```

```quiz
question: ¿Cuál de estas líneas compila?
options:
  - int a = 5L;
  - long b = 5;
  - float c = 2.5;
  - byte d = 300;
answer: 1
explain: De int a long se va de menor a mayor, así que Java convierte solo. En las otras tres el valor es de un tipo más grande, o no cabe, y falta el casting.
```

```quiz
question: ¿Qué muestra System.out.println((int) 2.9 + (int) 2.9);?
options:
  - "4"
  - "5"
  - "5.8"
  - "6"
answer: 0
explain: El casting va antes que la suma. Cada 2.9 se corta en 2, y 2 + 2 es 4. Con (int) (2.9 + 2.9) se cortaría 5.8 y saldría 5.
```
