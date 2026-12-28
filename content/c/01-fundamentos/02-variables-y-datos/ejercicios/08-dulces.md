---
title: Repartir dulces
difficulty: media
minutes: 8
tags:
  - división entera
  - módulo
summary: Reparte dulces en partes iguales y calcula cuántos sobran y cuántos faltarían para dar uno más.
hints:
  - Lo que recibe cada uno es una división entera, y lo que sobra es el resto con %.
  - text: Para darle uno más a cada uno, cada persona recibiría (lo que recibe + 1). Multiplica eso por la cantidad de personas y réstale los dulces que ya hay.
    after: 2
tests:
  - in: 23 4
    out: |
      Cada uno recibe: 5
      Sobran: 3
      Faltan para darle uno más a cada uno: 1
  - in: 30 6
    out: |
      Cada uno recibe: 5
      Sobran: 0
      Faltan para darle uno más a cada uno: 6
  - in: 7 10
    hidden: true
    out: |
      Cada uno recibe: 0
      Sobran: 7
      Faltan para darle uno más a cada uno: 3
  - in: 100 7
    hidden: true
    out: |
      Cada uno recibe: 14
      Sobran: 2
      Faltan para darle uno más a cada uno: 5
  - in: 1 1
    hidden: true
    out: |
      Cada uno recibe: 1
      Sobran: 0
      Faltan para darle uno más a cada uno: 1
---

En una fiesta hay `n` dulces para repartir entre `k` personas, en partes iguales y sin partir ninguno. Lee `n` y `k` y muestra:

- cuántos dulces recibe cada persona,
- cuántos sobran,
- cuántos dulces más habría que comprar para darle uno más a cada persona.

Con la entrada `23 4`:

```output
Cada uno recibe: 5
Sobran: 3
Faltan para darle uno más a cada uno: 1
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    int cada_uno = n / k;
    int sobran = n % k;
    int faltan = k * (cada_uno + 1) - n;
    printf("Cada uno recibe: %d\n", cada_uno);
    printf("Sobran: %d\n", sobran);
    printf("Faltan para darle uno más a cada uno: %d\n", faltan);
    return 0;
}
```

<!-- explicacion -->
Con enteros, `n / k` descarta los decimales y entrega justo lo que recibe cada persona, y `n % k` lo que sobra. Para dar uno más a cada uno se necesitan `k * (cada_uno + 1)` dulces en total; los que faltan son la diferencia con los `n` que ya hay. No hace falta ningún `if`: la cuenta funciona aunque no sobre ninguno.

<!-- pasos -->
1. Lee los dos enteros.
2. Cada persona recibe la parte entera de la división, y lo que sobra es el resto.
3. Piensa cuántos dulces harían falta en total si cada persona recibiera uno más.
4. Réstale a esa cantidad los dulces que hay: eso es lo que falta.

<!-- ojo -->
Piensa qué pasa con la última línea cuando no sobra ningún dulce.
