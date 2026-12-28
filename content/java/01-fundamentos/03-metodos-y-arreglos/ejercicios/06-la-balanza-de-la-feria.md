---
title: La balanza de la feria
difficulty: media
minutes: 10
tags:
  - double
  - Math.abs
  - métodos
summary: Compara la suma de varios pesos con el de la boleta, sin caer en la trampa de los decimales.
hints:
  - Suma los pesos en un double y compáralos con el total usando el método, nunca con ==.
  - text: 'Math.abs(a - b) es la distancia entre los dos números, sin importar cuál es mayor.'
    after: 2
  - text: Si no son casi iguales, la diferencia suma - total dice qué pasó. Si es positiva, sobran kilos.
    after: 3
tests:
  - in: |-
      0.3
      0.1
      0.1
      0.1
    out: |
      Suma: 0.300 kg
      La boleta cuadra
  - in: |-
      2.5
      1.2
      1.0
    out: |
      Suma: 2.200 kg
      Faltan 0.300 kg
  - in: |-
      1.5
      0.75
      0.8
    hidden: true
    out: |
      Suma: 1.550 kg
      Sobran 0.050 kg
  - in: |-
      1
      0.1
      0.1
      0.1
      0.1
      0.1
      0.1
      0.1
      0.1
      0.1
      0.1
    hidden: true
    out: |
      Suma: 1.000 kg
      La boleta cuadra
  - in: '4.2'
    hidden: true
    out: |
      Suma: 0.000 kg
      Faltan 4.200 kg
---

En un puesto de la feria se pesa cada bolsa y al final se revisa la boleta. Lee el total que dice la boleta y después el peso de cada bolsa, todos en kilos y uno por línea, hasta que se acabe la entrada.

Muestra la suma de las bolsas y, según cómo quede frente a la boleta, `La boleta cuadra`, `Faltan` o `Sobran` con la diferencia. Los pesos van con tres decimales. La balanza mide de a un gramo, así que dos pesos son iguales si la distancia entre ellos es menor que 0.001.

Escribe esa comparación en un método `casiIguales(double a, double b)` que devuelva un `boolean`.

Con esta entrada:

```text
0.3
0.1
0.1
0.1
```

la salida es:

```output
Suma: 0.300 kg
La boleta cuadra
```

Con `2.5` en la boleta y bolsas de `1.2` y `1.0`:

```output
Suma: 2.200 kg
Faltan 0.300 kg
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    static boolean casiIguales(double a, double b) {
        return Math.abs(a - b) < 0.001;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        double total = Double.parseDouble(lector.readLine());
        double suma = 0;
        String linea = lector.readLine();
        while (linea != null) {
            suma += Double.parseDouble(linea);
            linea = lector.readLine();
        }
        System.out.printf("Suma: %.3f kg%n", suma);
        if (casiIguales(suma, total)) {
            System.out.println("La boleta cuadra");
        } else if (suma < total) {
            System.out.printf("Faltan %.3f kg%n", total - suma);
        } else {
            System.out.printf("Sobran %.3f kg%n", suma - total);
        }
    }
}
```

<!-- explicacion -->
Tres veces 0.1 da 0.30000000000000004, así que con `suma == total` el primer ejemplo diría que sobran 0.000 kg. La tolerancia arregla eso, y además tiene sentido para el problema: la balanza no distingue menos de un gramo. Con `casiIguales` en un método aparte, el `if` se lee como la pregunta que quieres hacer, y la tolerancia queda escrita en un solo lugar.

<!-- pasos -->
1. Lee el total de la boleta y después suma las bolsas hasta que no queden líneas.
2. En el método, calcula la distancia entre los dos números, sin signo, y pregunta si es menor que la tolerancia.
3. Si la suma y el total son casi iguales, la boleta cuadra.
4. Si no, mira cuál es mayor para saber si faltan o sobran, y muestra la diferencia.

<!-- ojo -->
La diferencia se muestra siempre positiva y con tres decimales.

<!-- pregunta -->
```quiz
question: ¿Por qué no basta con comparar los dos pesos con ==?
options:
  - Porque == no sirve con double
  - Porque los decimales se guardan con un error mínimo
  - Porque los pesos son textos
answer: 1
explain: Sumar 0.1 tres veces no da exactamente 0.3. Por eso se acepta una distancia muy chica.
```
