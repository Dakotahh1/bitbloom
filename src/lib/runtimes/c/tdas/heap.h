#ifndef HEAP_H
#define HEAP_H

/*
 * TDA Cola con prioridad, hecho con un montículo binario de máximos.
 * Sale primero el dato de mayor prioridad; con prioridades iguales, el que
 * entró antes. Para que salga primero la menor, usa la prioridad con signo
 * negativo. Guarda punteros (void *): no copia los datos ni los libera.
 */
typedef struct Heap Heap;

/* Crea una cola con prioridad vacía. */
Heap *heap_create(void);

/* Agrega un dato con su prioridad. */
void heap_push(Heap *H, void *data, int priority);

/* Retorna el dato de mayor prioridad sin sacarlo. NULL si está vacía. */
void *heap_top(Heap *H);

/* Saca el dato de mayor prioridad y lo retorna. NULL si está vacía. */
void *heap_pop(Heap *H);

/* Cantidad de datos. */
int heap_size(Heap *H);

/* Saca todos los datos. */
void heap_clean(Heap *H);

/* Libera la cola. Los datos que guardaba siguen siendo tuyos. */
void heap_destroy(Heap *H);

#endif
