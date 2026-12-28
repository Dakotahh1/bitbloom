---
title: Números de Armstrong
difficulty: media
minutes: 15
tags:
  - funciones
  - descomposición numérica
summary: Encuentra los números que son iguales a la suma de sus dígitos elevados a la cantidad de dígitos.
hints:
  - 'Para recorrer los dígitos de n: el último es n % 10, y n / 10 lo elimina. Repite mientras n sea mayor que 0.'
  - text: Primero cuenta los dígitos con una función. Después, en otra, suma cada dígito elevado a esa cantidad usando tu propia potencia.
    after: 2
  - text: Cuidado con modificar n mientras lo recorres. Trabaja con una copia para poder compararla al final con el número original.
    after: 3
tests:
  - in: 100 500
    out: |
      153
      370
      371
      407
  - in: 1 9
    out: |
      1
      2
      3
      4
      5
      6
      7
      8
      9
  - in: 10 99
    out: |
      Ninguno
  - in: 1000 9999
    hidden: true
    out: |
      1634
      8208
      9474
  - in: 150 160
    hidden: true
    out: |
      153
---

Un número de Armstrong es igual a la suma de sus dígitos, cada uno elevado a la cantidad de dígitos que tiene el número. Por ejemplo, 153 tiene 3 dígitos y 1³ + 5³ + 3³ = 1 + 125 + 27 = 153.

Lee dos enteros positivos `a` y `b` (con `a <= b`) y muestra todos los números de Armstrong entre ellos, inclusive, uno por línea. Si no hay ninguno, muestra `Ninguno`.

Organiza tu solución en funciones: una que cuente los dígitos, otra que calcule potencias y otra que decida si un número es de Armstrong.

Con la entrada `100 500`:

```output
153
370
371
407
```

<!-- plantilla -->
```c
#include <stdio.h>

int contarDigitos(int n) {

}

int potencia(int base, int exponente) {

}

int esArmstrong(int n) {

}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int contarDigitos(int n) {
    int cantidad = 0;
    while (n > 0) {
        cantidad++;
        n /= 10;
    }
    return cantidad;
}

int potencia(int base, int exponente) {
    int resultado = 1;
    for (int i = 0; i < exponente; i++) {
        resultado *= base;
    }
    return resultado;
}

int esArmstrong(int n) {
    int digitos = contarDigitos(n);
    int suma = 0;
    int resto = n;
    while (resto > 0) {
        suma += potencia(resto % 10, digitos);
        resto /= 10;
    }
    return suma == n;
}

int main(void) {
    int a, b, encontrados = 0;
    scanf("%d %d", &a, &b);
    for (int i = a; i <= b; i++) {
        if (esArmstrong(i)) {
            printf("%d\n", i);
            encontrados++;
        }
    }
    if (encontrados == 0) {
        printf("Ninguno\n");
    }
    return 0;
}
```

<!-- explicacion -->
Este es el patrón de **descomposición numérica**: `n % 10` entrega el último dígito y `n / 10` lo quita. Repetido en un ciclo, recorre todos los dígitos de derecha a izquierda. En `esArmstrong` se usa la copia `resto` para no perder el valor de `n`, que se necesita en la comparación final. Los números de un dígito son todos de Armstrong, porque cada uno es igual a sí mismo elevado a 1.

<!-- pasos -->
1. Escribe la función que cuenta los dígitos: divide por diez hasta que no quede nada.
2. Escribe la función de la potencia con un ciclo.
3. Para saber si un número es de Armstrong, saca sus dígitos uno a uno, eleva cada uno a la cantidad de dígitos y súmalos.
4. Compara esa suma con el número original.
5. En la función principal, recorre el intervalo, muestra los que cumplen y cuéntalos por si no hay ninguno.

<!-- ojo -->
El exponente no es siempre 3: es la cantidad de dígitos que tiene cada número.
