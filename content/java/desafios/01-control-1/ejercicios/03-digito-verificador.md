---
title: Dígito verificador
difficulty: dificil
minutes: 18
tags:
  - String
  - métodos
  - módulo 11
summary: Revisa el dígito verificador de un RUT con el algoritmo del módulo 11.
tests:
  - in: 12345678-5
    out: |
      RUT válido
  - in: 11111111-1
    out: |
      RUT válido
  - in: 7654321-7
    out: |
      RUT inválido, el dígito debía ser 6
  - in: 10000013-K
    hidden: true
    out: |
      RUT válido
  - in: 10000004-0
    hidden: true
    out: |
      RUT válido
  - in: 20000000-K
    hidden: true
    out: |
      RUT inválido, el dígito debía ser 5
  - in: 9876543-3
    hidden: true
    out: |
      RUT válido
  - in: 1-9
    hidden: true
    out: |
      RUT válido
---

El dígito verificador de un RUT se calcula con el **módulo 11**:

1. Se toman las cifras del número de derecha a izquierda y se multiplican por 2, 3, 4, 5, 6, 7, y de nuevo 2, 3, y así.
2. Se suman esos productos y se calcula 11 menos el resto de dividir la suma por 11.
3. Si el resultado es 11, el dígito es `0`; si es 10, es `K`; si no, es ese número.

Lee un RUT sin puntos, con guion y el dígito al final, que puede ser una `K` mayúscula. Escribe un método que reciba el número y devuelva el dígito correcto como `char`, y muestra si el RUT es válido.

Con la entrada `12345678-5`, la salida es:

```output
RUT válido
```

Con `7654321-7`:

```output
RUT inválido, el dígito debía ser 6
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static char digito(int numero) {
        int suma = 0;
        int factor = 2;
        while (numero > 0) {
            suma += numero % 10 * factor;
            numero = numero / 10;
            factor++;
            if (factor > 7) {
                factor = 2;
            }
        }
        int resultado = 11 - suma % 11;
        if (resultado == 11) {
            return '0';
        }
        if (resultado == 10) {
            return 'K';
        }
        return (char) ('0' + resultado);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String rut = sc.next();
        String[] partes = rut.split("-");
        int numero = Integer.parseInt(partes[0]);
        char dado = partes[1].charAt(0);
        char correcto = digito(numero);
        if (dado == correcto) {
            System.out.println("RUT válido");
        } else {
            System.out.println("RUT inválido, el dígito debía ser " + correcto);
        }
    }
}
```

<!-- explicacion -->
Recorrer el número con `% 10` y `/ 10` entrega las cifras justo de derecha a izquierda, como pide el algoritmo. El factor vuelve a 2 después del 7. Para pasar un número del 0 al 9 a su carácter se suma a `'0'`, lo contrario de restar `'0'` que viste en la lección de texto.
