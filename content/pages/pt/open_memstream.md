---
title: open_memstream
summary: escrever em um `FILE` que cresce sozinho na memória
header: stdio.h
section: 3
seeAlso: [fmemopen, asprintf, fclose]
---

# @name

open_memstream - escrever em um `FILE` que cresce sozinho na memória

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *open_memstream(char **destino, size_t *tamanho);
```

# @description

Esta função cria um `FILE` para escrita cujo conteúdo vai para um bloco de memória que cresce conforme necessário. Ao fechar o arquivo com [fclose](man:fclose), `destino` aponta para o texto completo e `tamanho` traz o comprimento.

É o jeito confortável de montar um texto grande com [fprintf](man:fprintf) sem calcular tamanhos. Libere `destino` com [free](man:3/free).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *texto;
    size_t tamanho;
    FILE *memoria = open_memstream(&texto, &tamanho);
    fprintf(memoria, "%i + %i = %i", 2, 3, 5);
    fclose(memoria);
    printf("%s (%lu bytes)\n", texto, tamanho);
    free(texto);
}
```
