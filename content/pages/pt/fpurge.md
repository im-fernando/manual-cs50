---
title: fpurge
summary: descartar o que está acumulado sem gravar
header: stdio.h
section: 3
seeAlso: [fflush, setvbuf]
---

# @name

fpurge - descartar o que está acumulado sem gravar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fpurge(FILE *arquivo);
```

# @description

Esta função joga fora o que está acumulado para o `arquivo` **sem** gravar — o contrário de [fflush](man:fflush), que grava.

É raramente usada e não é padrão; em geral, o que se quer é `fflush`.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` em caso de sucesso, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    printf("isso pode nem aparecer");
    fpurge(stdout);
    printf("\npronto\n");
}
```
