#include <stdlib.h>
#include "list.h"

/* Lista doblemente enlazada con punteros al primero, al último y al actual. */
typedef struct Node {
    void *data;
    struct Node *next;
    struct Node *prev;
} Node;

struct List {
    Node *head;
    Node *tail;
    Node *current;
    int size;
};

static Node *new_node(void *data) {
    Node *n = malloc(sizeof(Node));
    if (n == NULL) abort();
    n->data = data;
    n->next = NULL;
    n->prev = NULL;
    return n;
}

/* Desenlaza el nodo, lo libera y retorna su dato. */
static void *unlink_node(List *L, Node *n) {
    void *data = n->data;
    if (n->prev != NULL) n->prev->next = n->next;
    else L->head = n->next;
    if (n->next != NULL) n->next->prev = n->prev;
    else L->tail = n->prev;
    if (L->current == n) L->current = n->next;
    free(n);
    L->size--;
    return data;
}

List *list_create(void) {
    List *L = malloc(sizeof(List));
    if (L == NULL) abort();
    L->head = NULL;
    L->tail = NULL;
    L->current = NULL;
    L->size = 0;
    return L;
}

void *list_first(List *L) {
    if (L == NULL) return NULL;
    L->current = L->head;
    return L->current != NULL ? L->current->data : NULL;
}

void *list_next(List *L) {
    if (L == NULL || L->current == NULL) return NULL;
    L->current = L->current->next;
    return L->current != NULL ? L->current->data : NULL;
}

void *list_last(List *L) {
    if (L == NULL) return NULL;
    L->current = L->tail;
    return L->current != NULL ? L->current->data : NULL;
}

void *list_prev(List *L) {
    if (L == NULL || L->current == NULL) return NULL;
    L->current = L->current->prev;
    return L->current != NULL ? L->current->data : NULL;
}

void *list_current(List *L) {
    if (L == NULL || L->current == NULL) return NULL;
    return L->current->data;
}

void list_pushFront(List *L, void *data) {
    if (L == NULL) return;
    Node *n = new_node(data);
    n->next = L->head;
    if (L->head != NULL) L->head->prev = n;
    else L->tail = n;
    L->head = n;
    L->size++;
}

void list_pushBack(List *L, void *data) {
    if (L == NULL) return;
    Node *n = new_node(data);
    n->prev = L->tail;
    if (L->tail != NULL) L->tail->next = n;
    else L->head = n;
    L->tail = n;
    L->size++;
}

void list_pushCurrent(List *L, void *data) {
    if (L == NULL) return;
    if (L->current == NULL) {
        list_pushBack(L, data);
        return;
    }
    Node *c = L->current;
    Node *n = new_node(data);
    n->prev = c;
    n->next = c->next;
    if (c->next != NULL) c->next->prev = n;
    else L->tail = n;
    c->next = n;
    L->size++;
}

void *list_popFront(List *L) {
    if (L == NULL || L->head == NULL) return NULL;
    return unlink_node(L, L->head);
}

void *list_popBack(List *L) {
    if (L == NULL || L->tail == NULL) return NULL;
    return unlink_node(L, L->tail);
}

void *list_popCurrent(List *L) {
    if (L == NULL || L->current == NULL) return NULL;
    return unlink_node(L, L->current);
}

int list_size(List *L) {
    return L != NULL ? L->size : 0;
}

void list_clean(List *L) {
    if (L == NULL) return;
    while (L->head != NULL) unlink_node(L, L->head);
    L->current = NULL;
}

void list_destroy(List *L) {
    if (L == NULL) return;
    list_clean(L);
    free(L);
}
