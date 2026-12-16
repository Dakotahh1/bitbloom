#include <stdlib.h>
#include "heap.h"

/* Montículo de máximos en un arreglo: los hijos de i están en 2i+1 y 2i+2. */
typedef struct {
    void *data;
    int priority;
    long order; /* orden de llegada, para desempatar */
} HeapItem;

struct Heap {
    HeapItem *items;
    int size;
    int capacity;
    long arrivals;
};

/* ¿Debe salir a antes que b? */
static int before(const HeapItem *a, const HeapItem *b) {
    if (a->priority != b->priority) return a->priority > b->priority;
    return a->order < b->order;
}

static void swap(HeapItem *a, HeapItem *b) {
    HeapItem t = *a;
    *a = *b;
    *b = t;
}

Heap *heap_create(void) {
    Heap *H = malloc(sizeof(Heap));
    if (H == NULL) abort();
    H->capacity = 16;
    H->items = malloc(sizeof(HeapItem) * (size_t) H->capacity);
    if (H->items == NULL) abort();
    H->size = 0;
    H->arrivals = 0;
    return H;
}

void heap_push(Heap *H, void *data, int priority) {
    if (H == NULL) return;
    if (H->size == H->capacity) {
        H->capacity *= 2;
        HeapItem *grown = realloc(H->items, sizeof(HeapItem) * (size_t) H->capacity);
        if (grown == NULL) abort();
        H->items = grown;
    }
    int i = H->size++;
    H->items[i].data = data;
    H->items[i].priority = priority;
    H->items[i].order = H->arrivals++;
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (!before(&H->items[i], &H->items[parent])) break;
        swap(&H->items[i], &H->items[parent]);
        i = parent;
    }
}

void *heap_top(Heap *H) {
    if (H == NULL || H->size == 0) return NULL;
    return H->items[0].data;
}

void *heap_pop(Heap *H) {
    if (H == NULL || H->size == 0) return NULL;
    void *top = H->items[0].data;
    H->items[0] = H->items[--H->size];
    int i = 0;
    for (;;) {
        int left = 2 * i + 1;
        int right = left + 1;
        int first = i;
        if (left < H->size && before(&H->items[left], &H->items[first])) first = left;
        if (right < H->size && before(&H->items[right], &H->items[first])) first = right;
        if (first == i) break;
        swap(&H->items[i], &H->items[first]);
        i = first;
    }
    return top;
}

int heap_size(Heap *H) {
    return H != NULL ? H->size : 0;
}

void heap_clean(Heap *H) {
    if (H == NULL) return;
    H->size = 0;
}

void heap_destroy(Heap *H) {
    if (H == NULL) return;
    free(H->items);
    free(H);
}
