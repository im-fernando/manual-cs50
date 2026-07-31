---
title: fdopen
summary: envolver um descritor de arquivo em um `FILE`
header: stdio.h
section: 3
seeAlso: [fopen, fileno, fclose, 3/mkstemp]
---

# @name

fdopen - envolver um descritor de arquivo em um `FILE`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *fdopen(int fd, string modo);
```

# @description

Esta função cria um `FILE` em cima de um descritor já aberto, permitindo usar as funções confortáveis de `stdio.h` — [fprintf](man:fprintf), [fgets](man:fgets) — em algo que veio de [open](man:2/read) ou de [mkstemp](man:3/mkstemp).

O `modo` precisa ser compatível com o modo em que o descritor foi aberto. Depois disso, feche apenas com [fclose](man:fclose): ele já fecha o descritor por baixo.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char modelo[] = "/tmp/cs50XXXXXX";
    int fd = mkstemp(modelo);
    FILE *arquivo = fdopen(fd, "w");
    if (arquivo == NULL)
    {
        return 1;
    }
    fprintf(arquivo, "ola\n");
    fclose(arquivo);
    remove(modelo);
}
```
