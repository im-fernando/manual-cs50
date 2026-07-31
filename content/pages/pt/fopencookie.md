---
title: fopencookie
summary: criar um `FILE` com funções próprias de leitura e escrita
header: stdio.h
section: 3
seeAlso: [fmemopen, open_memstream, fopen]
---

# @name

fopencookie - criar um `FILE` com funções próprias de leitura e escrita

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *fopencookie(void *dados, string modo, cookie_io_functions_t funcoes);
```

# @description

Esta função cria um `FILE` cujo comportamento é definido por você: em vez de ler e escrever em disco, ele chama as funções que você entregar na estrutura `funcoes` — para ler, escrever, posicionar e fechar.

É o recurso mais avançado desta família e permite, por exemplo, criar um `FILE` que descomprime dados na hora ou envia tudo pela rede.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <string.h>

ssize_t escrever(void *dados, const char *buffer, size_t tamanho)
{
    printf("[%.*s]", (int) tamanho, buffer);
    return tamanho;
}

int main(void)
{
    cookie_io_functions_t funcoes = {NULL, escrever, NULL, NULL};
    FILE *arquivo = fopencookie(NULL, "w", funcoes);
    fprintf(arquivo, "ola");
    fclose(arquivo);
    printf("\n");
}
```
