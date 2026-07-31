---
title: aligned_alloc
summary: reservar memória começando em um endereço múltiplo de um valor
header: stdlib.h
section: 3
seeAlso: [malloc, calloc, free]
---

# @name

aligned_alloc - reservar memória começando em um endereço múltiplo de um valor

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *aligned_alloc(size_t alinhamento, size_t tamanho);
```

# @description

Esta função reserva `tamanho` bytes começando em um endereço múltiplo de `alinhamento`.

Isso importa para código que usa instruções vetoriais do processador ou conversa com dispositivos, que costumam exigir endereços alinhados. O `alinhamento` deve ser uma potência de dois, e `tamanho` deve ser múltiplo dele.

Libere com [free](man:free), como qualquer outra reserva.

# @return-value

Devolve um ponteiro para a memória reservada, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    void *area = aligned_alloc(64, 256);
    if (area == NULL)
    {
        return 1;
    }
    printf("%s\n", ((unsigned long) area % 64 == 0) ? "alinhado" : "nao alinhado");
    free(area);
}
```
