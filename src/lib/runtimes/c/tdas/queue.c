#include <stdlib.h>
#include "queue.h"

/* Lista enlazada simple con punteros al primero y al último: insertar y sacar son O(1). */
typedef struct QueueNode {
    void *data;
    struct QueueNode *next;
} QueueNode;

struct Queue {
    QueueNode *front;
    QueueNode *back;
    int size;
};

Queue *queue_create(void) {
    Queue *Q = malloc(sizeof(Queue));
    if (Q == NULL) abort();
    Q->front = NULL;
    Q->back = NULL;
    Q->size = 0;
    return Q;
}

void queue_insert(Queue *Q, void *data) {
    if (Q == NULL) return;
    QueueNode *n = malloc(sizeof(QueueNode));
    if (n == NULL) abort();
    n->data = data;
    n->next = NULL;
    if (Q->back != NULL) Q->back->next = n;
    else Q->front = n;
    Q->back = n;
    Q->size++;
}

void *queue_front(Queue *Q) {
    if (Q == NULL || Q->front == NULL) return NULL;
    return Q->front->data;
}

void *queue_remove(Queue *Q) {
    if (Q == NULL || Q->front == NULL) return NULL;
    QueueNode *n = Q->front;
    void *data = n->data;
    Q->front = n->next;
    if (Q->front == NULL) Q->back = NULL;
    free(n);
    Q->size--;
    return data;
}

int queue_size(Queue *Q) {
    return Q != NULL ? Q->size : 0;
}

void queue_clean(Queue *Q) {
    if (Q == NULL) return;
    while (Q->front != NULL) queue_remove(Q);
}

void queue_destroy(Queue *Q) {
    if (Q == NULL) return;
    queue_clean(Q);
    free(Q);
}
