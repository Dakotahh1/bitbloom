---
title: Segundos vividos
difficulty: media
minutes: 7
tags:
  - long
  - conversión de tipos
summary: Calcula cuántos días y cuántos segundos tiene una vida, sin que el int se desborde.
hints:
  - Un int llega hasta unos 2.100 millones, y 70 años ya tienen más segundos que eso.
  - text: 'Convierte antes de multiplicar: (long) dias * 24 * 60 * 60. Si conviertes el resultado, el desborde ya ocurrió.'
    after: 2
tests:
  - in: '19'
    out: |
      Días: 6935
      Segundos: 599184000
  - in: '70'
    out: |
      Días: 25550
      Segundos: 2207520000
  - in: '100'
    hidden: true
    out: |
      Días: 36500
      Segundos: 3153600000
  - in: '0'
    hidden: true
    out: |
      Días: 0
      Segundos: 0
---

Lee una edad en años y muestra cuántos días y cuántos segundos son, contando cada año de 365 días.

Con la entrada `19`, la salida es:

```output
Días: 6935
Segundos: 599184000
```

Con `70`:

```output
Días: 25550
Segundos: 2207520000
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int edad = Integer.parseInt(lector.readLine());
        int dias = edad * 365;
        long segundos = (long) dias * 24 * 60 * 60;
        System.out.println("Días: " + dias);
        System.out.println("Segundos: " + segundos);
    }
}
```

<!-- explicacion -->
Los segundos de 70 años no caben en un `int`. Si escribes `int segundos = dias * 24 * 60 * 60;`, Java no avisa: el número da la vuelta y muestra `-2087447296`. Tampoco sirve `long segundos = dias * 24 * 60 * 60;`, porque la multiplicación se hace entre `int` y recién después se guarda en el `long`. Con `(long) dias` la primera multiplicación ya es entre `long`, y todas las que siguen también. Los días sí caben en un `int` hasta edades de millones de años.

<!-- pasos -->
1. Lee la edad y multiplícala por los días del año.
2. De días pasa a segundos: horas del día, minutos de la hora y segundos del minuto.
3. Haz esa cuenta con un tipo que aguante números más grandes que un entero normal.

<!-- ojo -->
El tipo grande tiene que estar desde la primera multiplicación, no solo al guardar el resultado.

<!-- pregunta -->
```quiz
question: ¿Por qué los segundos se guardan en un long?
options:
  - Porque tienen decimales
  - Porque pueden pasar de 2.100 millones
  - Porque así se muestran con puntos
answer: 1
explain: Un int llega hasta unos 2.100 millones. Con 70 años ya son más de 2.200 millones.
```
