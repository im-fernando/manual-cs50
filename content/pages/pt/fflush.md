---
title: fflush
summary: forçar a escrita do que está esperando na fila
header: stdio.h
section: 3
seeAlso: [printf, fclose, fputs]
---

# @name

fflush - forçar a escrita do que está esperando na fila

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fflush(FILE *arquivo);
```

# @description

Esta função manda para o destino tudo o que já foi escrito mas ainda está esperando em memória.

Ela resolve o caso clássico de imprimir algo sem quebra de linha e não ver nada aparecer: `printf("carregando..."); fflush(stdout);`.

Passar `NULL` esvazia a fila de todos os arquivos abertos para escrita.

# @return-value

Devolve `0` em caso de sucesso, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    printf("carregando");
    fflush(stdout);
    sleep(1);
    printf(" pronto\n");
}
```
