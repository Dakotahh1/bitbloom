#ifndef QUEUE_H
#define QUEUE_H

/*
 * TDA Cola: el primer dato que entra es el primero que sale (FIFO).
 * Guarda punteros (void *): no copia los datos ni los libera.
 */
typedef struct Queue Queue;

/* Crea una cola vacía. */
Queue *queue_create(void);

/* Agrega un dato al final de la cola. */
void queue_insert(Queue *Q, void *data);

/* Retorna el primer dato sin sacarlo. NULL si la cola está vacía. */
void *queue_front(Queue *Q);

/* Saca el primer dato y lo retorna. NULL si la cola está vacía. */
void *queue_remove(Queue *Q);

/* Cantidad de datos de la cola. */
int queue_size(Queue *Q);

/* Saca todos los datos y deja la cola vacía. */
void queue_clean(Queue *Q);

/* Libera la cola. Los datos que guardaba siguen siendo tuyos. */
void queue_destroy(Queue *Q);

#endif
