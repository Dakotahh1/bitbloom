---
title: ¿Existe esa fecha?
difficulty: dificil
minutes: 15
tags:
  - if
  - años bisiestos
summary: Revisa si un día, mes y año forman una fecha real, considerando los bisiestos.
hints:
  - Primero calcula cuántos días tiene el mes. Abril, junio, septiembre y noviembre tienen 30; febrero depende del año; el resto tiene 31.
  - text: Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400.
    after: 2
  - text: Con los días del mes calculados, la fecha es válida si el mes está entre 1 y 12 y el día entre 1 y esa cantidad.
    after: 3
tests:
  - in: 29 2 2024
    out: |
      Fecha válida
  - in: 31 4 2025
    out: |
      Fecha inválida
  - in: 15 13 2025
    out: |
      Fecha inválida
  - in: 29 2 1900
    hidden: true
    out: |
      Fecha inválida
  - in: 29 2 2000
    hidden: true
    out: |
      Fecha válida
  - in: 31 12 2025
    hidden: true
    out: |
      Fecha válida
  - in: 0 5 2025
    hidden: true
    out: |
      Fecha inválida
---

Lee tres enteros: día, mes y año (el año es positivo). Muestra `Fecha válida` si la fecha existe en el calendario o `Fecha inválida` si no.

Recuerda que febrero tiene 29 días en los años bisiestos. Un año es bisiesto si es divisible por 4 pero no por 100, salvo que también sea divisible por 400. Así, 2024 y 2000 son bisiestos, pero 1900 no.

Con la entrada `29 2 2024`:

```output
Fecha válida
```

Con la entrada `31 4 2025`:

```output
Fecha inválida
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int dia, mes, anio;
    scanf("%d %d %d", &dia, &mes, &anio);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int dia, mes, anio;
    scanf("%d %d %d", &dia, &mes, &anio);

    int diasMes;
    if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
        diasMes = 30;
    } else if (mes == 2) {
        if ((anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0) {
            diasMes = 29;
        } else {
            diasMes = 28;
        }
    } else {
        diasMes = 31;
    }

    if (mes >= 1 && mes <= 12 && dia >= 1 && dia <= diasMes) {
        printf("Fecha válida\n");
    } else {
        printf("Fecha inválida\n");
    }
    return 0;
}
```

<!-- explicacion -->
Separar el problema en dos pasos lo hace más fácil: primero averiguar cuántos días tiene el mes y después comparar. Si el mes no existe, `diasMes` queda en 31, pero no importa, porque la condición final revisa también que el mes esté entre 1 y 12.

<!-- pasos -->
1. Averigua cuántos días tiene ese mes: 30, 31 o el caso especial de febrero.
2. Para febrero, revisa si el año es bisiesto con la regla del enunciado.
3. Comprueba que el mes esté entre 1 y 12.
4. Comprueba que el día esté entre 1 y los días de ese mes.
5. La fecha es válida solo si todo se cumple a la vez.

<!-- ojo -->
No basta con revisar el día: el mes también puede venir mal.

<!-- pregunta -->
```quiz
question: ¿Existe el 29 de febrero de 2100?
options:
  - Sí, porque 2100 es divisible por 4
  - No, porque es divisible por 100 y no por 400
  - No, porque febrero nunca tiene 29 días
answer: 1
explain: Los años que terminan en dos ceros solo son bisiestos si también se dividen por 400, como el 2000.
```
