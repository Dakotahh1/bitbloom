---
title: Primos hasta n
difficulty: media
minutes: 12
tags:
  - ciclos anidados
  - divisores
summary: Muestra todos los números primos entre 2 y n.
hints:
  - Un número es primo si no tiene divisores entre 2 y él mismo menos uno. Para cada candidato, recorre esos posibles divisores.
  - text: Usa una variable que empiece en 1 (es primo) y cámbiala a 0 si encuentras un divisor. Al terminar el ciclo interno, muestra el número si sigue en 1.
    after: 2
  - text: Para separar con espacios sin dejar uno al final, puedes mostrar el espacio antes de cada primo excepto el primero.
    after: 3
tests:
  - in: '20'
    out: |
      2 3 5 7 11 13 17 19
  - in: '2'
    out: |
      2
  - in: '1'
    out: |
      Ninguno
  - in: '50'
    hidden: true
    out: |
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
  - in: '97'
    hidden: true
    out: |
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
---

Lee un entero `n` y muestra en una sola línea, separados por un espacio, todos los números primos desde 2 hasta `n`. Si no hay ninguno (porque `n` es menor que 2), muestra `Ninguno`.

Un número primo es mayor que 1 y solo se puede dividir exactamente por 1 y por sí mismo.

Con la entrada `20`:

```output
2 3 5 7 11 13 17 19
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n, encontrados = 0;
    scanf("%d", &n);

    for (int candidato = 2; candidato <= n; candidato++) {
        int esPrimo = 1;
        for (int d = 2; d * d <= candidato; d++) {
            if (candidato % d == 0) {
                esPrimo = 0;
                break;
            }
        }
        if (esPrimo) {
            if (encontrados > 0) {
                printf(" ");
            }
            printf("%d", candidato);
            encontrados++;
        }
    }

    if (encontrados == 0) {
        printf("Ninguno");
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
El ciclo externo recorre los candidatos y el interno busca divisores. No hace falta probar todos: si un número tiene un divisor, alguno de ellos es menor o igual que su raíz cuadrada, por eso basta con `d * d <= candidato`. El `break` corta la búsqueda apenas aparece un divisor. Probar hasta `candidato - 1` también es correcto, solo que más lento.

<!-- pasos -->
1. Recorre los candidatos desde el 2 hasta el número leído.
2. Para cada uno, supón que es primo y prueba si algún número desde el 2 lo divide exacto. Basta con probar hasta su raíz cuadrada.
3. Si aparece un divisor, ya no es primo y puedes dejar de buscar.
4. Si sigue siendo primo, muéstralo y cuéntalo, con un espacio antes desde el segundo.
5. Si al final no encontraste ninguno, avisa.

<!-- ojo -->
El 1 no es primo, y el número leído también puede estar en la lista.
