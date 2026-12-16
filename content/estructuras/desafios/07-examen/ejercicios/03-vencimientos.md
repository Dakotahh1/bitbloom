---
title: Vencimientos
difficulty: media
minutes: 30
tags:
  - mapa ordenado
  - list.h
tests:
  - in: |-
      AGREGA leche 20270310
      AGREGA pan 20270302
      AGREGA queso 20270415
      AGREGA yogur 20270310
      AGREGA jamon 20270320
      PROXIMO 20270305
      VENCE 20270310
      PROXIMO 20270305
      VENCE 20270301
      AGREGA mantequilla 20270320
      PROXIMO 20270320
      PROXIMO 20270501
    out: |
      Proximo desde 20270305: leche (20270310)
      Vencen hasta 20270310: pan leche yogur
      Proximo desde 20270305: jamon (20270320)
      Nada vence hasta 20270301
      Proximo desde 20270320: jamon (20270320)
      Nada vence desde 20270501
      Quedan: 3
  - in: |-
      PROXIMO 20270101
      VENCE 20270101
    out: |
      Nada vence desde 20270101
      Nada vence hasta 20270101
      Quedan: 0
  - in: |-
      AGREGA yogur 20270401
      VENCE 20270128
      VENCE 20270128
      AGREGA palta 20270407
      PROXIMO 20270308
      AGREGA palta 20270501
      AGREGA lechuga 20270604
      PROXIMO 20270508
      AGREGA pollo 20270118
      AGREGA jamon 20270101
      PROXIMO 20270202
      AGREGA jamon 20270208
      AGREGA jamon 20270304
      AGREGA jugo 20270501
      PROXIMO 20270308
      VENCE 20270606
      VENCE 20270105
      AGREGA tomates 20270101
      VENCE 20270223
      VENCE 20270519
      PROXIMO 20270405
      PROXIMO 20270128
      AGREGA manjar 20270317
      AGREGA pan 20270313
      VENCE 20270325
    hidden: true
    out: |
      Nada vence hasta 20270128
      Nada vence hasta 20270128
      Proximo desde 20270308: yogur (20270401)
      Proximo desde 20270508: lechuga (20270604)
      Proximo desde 20270202: yogur (20270401)
      Proximo desde 20270308: yogur (20270401)
      Vencen hasta 20270606: jamon pollo jamon jamon yogur palta palta jugo lechuga
      Nada vence hasta 20270105
      Vencen hasta 20270223: tomates
      Nada vence hasta 20270519
      Nada vence desde 20270405
      Nada vence desde 20270128
      Vencen hasta 20270325: pan manjar
      Quedan: 0
  - in: |-
      AGREGA galletas 20270111
      PROXIMO 20270513
      AGREGA jamon 20270211
      PROXIMO 20270608
      VENCE 20270128
      AGREGA manjar 20270224
      AGREGA pollo 20270124
      AGREGA queso 20270414
      VENCE 20270105
      VENCE 20270501
      AGREGA atun 20270516
      AGREGA lechuga 20270222
      PROXIMO 20270618
      PROXIMO 20270317
      AGREGA jugo 20270617
      AGREGA queso 20270128
      AGREGA mantequilla 20270309
      AGREGA palta 20270410
      AGREGA manjar 20270314
      VENCE 20270128
      PROXIMO 20270111
      AGREGA crema 20270308
      AGREGA jugo 20270111
      AGREGA galletas 20270328
      AGREGA queso 20270622
      AGREGA pollo 20270401
      PROXIMO 20270109
      VENCE 20270317
      AGREGA huevos 20270128
      AGREGA crema 20270510
      VENCE 20270128
      AGREGA galletas 20270127
      PROXIMO 20270502
      AGREGA jugo 20270228
      VENCE 20270128
      VENCE 20270108
      AGREGA mantequilla 20270223
      AGREGA tomates 20270301
      VENCE 20270424
      AGREGA atun 20270304
      PROXIMO 20270501
      AGREGA jugo 20270101
      VENCE 20270128
      PROXIMO 20270115
      AGREGA tomates 20270321
      AGREGA manjar 20270427
      PROXIMO 20270527
      AGREGA jugo 20270416
      PROXIMO 20270324
      PROXIMO 20270415
      AGREGA pollo 20270628
      AGREGA huevos 20270622
      AGREGA arroz 20270319
      PROXIMO 20270320
      AGREGA jamon 20270326
      AGREGA manjar 20270515
      AGREGA palta 20270404
      VENCE 20270128
      AGREGA pollo 20270513
      PROXIMO 20270323
    hidden: true
    out: |
      Nada vence desde 20270513
      Nada vence desde 20270608
      Vencen hasta 20270128: galletas
      Nada vence hasta 20270105
      Vencen hasta 20270501: pollo jamon manjar queso
      Nada vence desde 20270618
      Proximo desde 20270317: atun (20270516)
      Vencen hasta 20270128: queso
      Proximo desde 20270111: lechuga (20270222)
      Proximo desde 20270109: jugo (20270111)
      Vencen hasta 20270317: jugo lechuga crema mantequilla manjar
      Vencen hasta 20270128: huevos
      Proximo desde 20270502: crema (20270510)
      Vencen hasta 20270128: galletas
      Nada vence hasta 20270108
      Vencen hasta 20270424: mantequilla jugo tomates galletas pollo palta
      Proximo desde 20270501: crema (20270510)
      Vencen hasta 20270128: jugo
      Proximo desde 20270115: atun (20270304)
      Proximo desde 20270527: jugo (20270617)
      Proximo desde 20270324: jugo (20270416)
      Proximo desde 20270415: jugo (20270416)
      Proximo desde 20270320: tomates (20270321)
      Nada vence hasta 20270128
      Proximo desde 20270323: jamon (20270326)
      Quedan: 15
---

Un almacén lleva el control de las fechas de vencimiento de sus productos. Las fechas son números de la forma `AAAAMMDD`, como `20270315`, así que una fecha más temprana es un número menor. Lee comandos hasta que se acabe la entrada:

| Comando                 | Qué hace                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `AGREGA producto fecha` | Agrega un producto que vence en esa fecha. No muestra nada.                                    |
| `VENCE fecha`           | Saca todos los productos que vencen hasta esa fecha, incluida, y los muestra como `Vencen hasta fecha:` seguido de sus nombres, de la fecha más temprana a la más tardía, y los de la misma fecha en el orden en que se agregaron. Si no hay ninguno, muestra `Nada vence hasta fecha`. |
| `PROXIMO fecha`         | Muestra el producto que vence primero desde esa fecha, incluida, como `Proximo desde fecha: producto (vencimiento)`. Si varios vencen ese día, el primero que se agregó. Si no hay ninguno, muestra `Nada vence desde fecha`. |

Puede haber varios productos con el mismo nombre. Al final, muestra cuántos productos quedan. Usa un mapa ordenado por fecha, con la lista de los productos de cada fecha, y recuerda que no puedes eliminar del mapa mientras lo recorres.

Con la entrada:

```
AGREGA leche 20270310
AGREGA pan 20270302
AGREGA queso 20270415
AGREGA yogur 20270310
AGREGA jamon 20270320
PROXIMO 20270305
VENCE 20270310
PROXIMO 20270305
VENCE 20270301
AGREGA mantequilla 20270320
PROXIMO 20270320
PROXIMO 20270501
```

La salida es:

```output
Proximo desde 20270305: leche (20270310)
Vencen hasta 20270310: pan leche yogur
Proximo desde 20270305: jamon (20270320)
Nada vence hasta 20270301
Proximo desde 20270320: jamon (20270320)
Nada vence desde 20270501
Quedan: 3
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        char producto[31];
        int fecha;
        if (strcmp(comando, "AGREGA") == 0) {
            scanf("%30s %d", producto, &fecha);
        } else {
            scanf("%d", &fecha);
        }
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    Map *porFecha = sorted_map_create(lower_int);   /* fecha -> List de productos */
    int quedan = 0;
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        char producto[31];
        int fecha;
        if (strcmp(comando, "AGREGA") == 0) {
            scanf("%30s %d", producto, &fecha);
            MapPair *par = map_search(porFecha, &fecha);
            List *productos;
            if (par == NULL) {
                int *clave = malloc(sizeof(int));
                *clave = fecha;
                productos = list_create();
                map_insert(porFecha, clave, productos);
            } else {
                productos = par->value;
            }
            list_pushBack(productos, copiar(producto));
            quedan++;
        } else if (strcmp(comando, "VENCE") == 0) {
            scanf("%d", &fecha);
            /* No se puede eliminar mientras se recorre el mapa: primero se anotan las fechas. */
            List *vencidas = list_create();
            for (MapPair *par = map_first(porFecha); par != NULL && *(int *) par->key <= fecha; par = map_next(porFecha)) {
                list_pushBack(vencidas, par->key);
            }
            if (list_size(vencidas) == 0) {
                printf("Nada vence hasta %d\n", fecha);
            } else {
                printf("Vencen hasta %d:", fecha);
                for (int *clave = list_first(vencidas); clave != NULL; clave = list_next(vencidas)) {
                    MapPair *par = map_remove(porFecha, clave);
                    List *productos = par->value;
                    for (char *p = list_first(productos); p != NULL; p = list_next(productos)) {
                        printf(" %s", p);
                        free(p);
                        quedan--;
                    }
                    list_destroy(productos);
                    free(par);
                    free(clave);
                }
                printf("\n");
            }
            list_destroy(vencidas);
        } else if (strcmp(comando, "PROXIMO") == 0) {
            scanf("%d", &fecha);
            MapPair *par = map_upper_bound(porFecha, &fecha);
            if (par == NULL) {
                printf("Nada vence desde %d\n", fecha);
            } else {
                printf("Proximo desde %d: %s (%d)\n", fecha, (char *) list_first(par->value), *(int *) par->key);
            }
        }
    }
    printf("Quedan: %d\n", quedan);

    for (MapPair *par = map_first(porFecha); par != NULL; par = map_next(porFecha)) {
        List *productos = par->value;
        for (char *p = list_first(productos); p != NULL; p = list_next(productos)) {
            free(p);
        }
        list_destroy(productos);
        free(par->key);
    }
    map_destroy(porFecha);
    return 0;
}
```

<!-- explicacion -->
El mapa ordenado recorre las fechas de menor a mayor, así que los productos vencidos son un prefijo del recorrido: basta avanzar desde `map_first` mientras la fecha no pase del límite. Como el mapa no permite eliminar durante el recorrido, las fechas vencidas se anotan en una lista y se eliminan después.

`PROXIMO` es justo lo que hace `map_upper_bound`: lleva al primer par con fecha mayor o igual, sin recorrer las anteriores. Cada operación cuesta O(log n) más lo que muestra.
