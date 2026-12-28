---
title: Índice de masa corporal
difficulty: media
minutes: 10
tags:
  - else if
  - double
summary: Calcula el índice de masa corporal y muestra en qué categoría queda.
hints:
  - El IMC es el peso dividido por la altura al cuadrado.
  - text: Revisa las categorías de menor a mayor con else if. Así cada condición solo necesita el límite de arriba.
    after: 2
tests:
  - in: 70 1.75
    out: |
      IMC: 22.9
      Categoría: normal
  - in: 50 1.80
    out: |
      IMC: 15.4
      Categoría: bajo peso
  - in: 85 1.70
    hidden: true
    out: |
      IMC: 29.4
      Categoría: sobrepeso
  - in: 110 1.75
    hidden: true
    out: |
      IMC: 35.9
      Categoría: obesidad
  - in: 58 1.62
    hidden: true
    out: |
      IMC: 22.1
      Categoría: normal
  - in: 45 1.68
    hidden: true
    out: |
      IMC: 15.9
      Categoría: bajo peso
---

El índice de masa corporal (IMC) se calcula dividiendo el peso en kilos por el cuadrado de la altura en metros. Lee el peso y la altura (los dos pueden tener decimales), y muestra el IMC con un decimal y su categoría:

| IMC | Categoría |
| --- | --- |
| menos de 18.5 | bajo peso |
| desde 18.5 y menos de 25 | normal |
| desde 25 y menos de 30 | sobrepeso |
| 30 o más | obesidad |

Con la entrada `70 1.75`:

```output
IMC: 22.9
Categoría: normal
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    double peso, altura;
    scanf("%lf %lf", &peso, &altura);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    double peso, altura;
    scanf("%lf %lf", &peso, &altura);
    double imc = peso / (altura * altura);
    printf("IMC: %.1f\n", imc);
    if (imc < 18.5) {
        printf("Categoría: bajo peso\n");
    } else if (imc < 25) {
        printf("Categoría: normal\n");
    } else if (imc < 30) {
        printf("Categoría: sobrepeso\n");
    } else {
        printf("Categoría: obesidad\n");
    }
    return 0;
}
```

<!-- explicacion -->
Los paréntesis en `altura * altura` son necesarios: sin ellos, `peso / altura * altura` dividiría y volvería a multiplicar, y daría el peso. En la cadena de `else if`, cada condición se revisa solo si las anteriores fallaron, así que `imc < 25` ya sabe que el IMC es al menos 18.5 y no hace falta escribir los dos límites.

<!-- pasos -->
1. Lee el peso y la altura con decimales.
2. Divide el peso por la altura multiplicada por sí misma.
3. Muestra el índice con un decimal.
4. Compáralo con los límites de la tabla, de menor a mayor: el primero que se cumpla da la categoría.

<!-- ojo -->
La categoría se decide con el índice completo, no con el número redondeado que muestras.
