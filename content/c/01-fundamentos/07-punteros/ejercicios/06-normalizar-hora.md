---
title: Ordenar una hora desbordada
difficulty: media
minutes: 10
tags:
  - punteros
  - módulo
summary: Corrige una duración con segundos o minutos de más, modificando tres variables a través de punteros.
hints:
  - Los segundos que pasan de 60 se convierten en minutos con *s / 60, y lo que queda es *s % 60.
  - text: Primero lleva los segundos sobrantes a los minutos y después los minutos sobrantes a las horas. En ese orden, los segundos convertidos también se reparten bien.
    after: 2
tests:
  - in: 1 75 130
    out: |
      2 h 17 min 10 s
  - in: 0 0 3725
    out: |
      1 h 2 min 5 s
  - in: 5 59 60
    hidden: true
    out: |
      6 h 0 min 0 s
  - in: 0 0 59
    hidden: true
    out: |
      0 h 0 min 59 s
  - in: 10 600 6000
    hidden: true
    out: |
      21 h 40 min 0 s
---

Al sumar varias duraciones a mano quedan resultados como `1 h 75 min 130 s`, con más de 59 minutos o segundos. Escribe la función `void normalizar(int *h, int *m, int *s)`, que corrige las tres variables para que los minutos y los segundos queden entre 0 y 59, sin cambiar la duración total. Las horas no tienen límite.

Lee horas, minutos y segundos, normalízalos con tu función y muestra el resultado.

Con la entrada `1 75 130`:

```output
2 h 17 min 10 s
```

<!-- plantilla -->
```c
#include <stdio.h>

void normalizar(int *h, int *m, int *s) {

}

int main(void) {
    int h, m, s;
    scanf("%d %d %d", &h, &m, &s);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void normalizar(int *h, int *m, int *s) {
    *m += *s / 60;
    *s = *s % 60;
    *h += *m / 60;
    *m = *m % 60;
}

int main(void) {
    int h, m, s;
    scanf("%d %d %d", &h, &m, &s);
    normalizar(&h, &m, &s);
    printf("%d h %d min %d s\n", h, m, s);
    return 0;
}
```

<!-- explicacion -->
El orden de las cuatro líneas importa. Los minutos se completan con los segundos sobrantes antes de repartirlos hacia las horas; si se hiciera al revés, los minutos que vienen de los segundos podrían pasar de 59 y quedarían sin corregir. `*m += *s / 60` modifica la variable de `main` directamente, igual que si se escribiera ahí.

<!-- pasos -->
1. Parte por los segundos: los minutos completos que contienen se suman a los minutos.
2. Deja en los segundos solo lo que sobra.
3. Haz lo mismo con los minutos, que ahora pueden haber crecido, y pasa lo que corresponda a las horas.
4. Muestra las tres variables después de llamar a la función.

<!-- ojo -->
Lo que pasa de segundos a minutos también puede completar horas.
