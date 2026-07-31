---
title: rename
summary: mudar o nome ou o lugar de um arquivo
header: stdio.h
section: 2
seeAlso: [3/remove, 2/unlink, 3/perror]
---

# @name

rename - mudar o nome ou o lugar de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int rename(string antigo, string novo);
```

# @description

Esta função renomeia o arquivo `antigo` para `novo`, o que também serve para movê-lo de pasta, desde que as duas estejam no mesmo sistema de arquivos.

Se já existir um arquivo com o nome `novo`, ele é substituído sem aviso.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>

int main(void)
{
    if (rename("rascunho.txt", "final.txt") == -1)
    {
        perror("rename");
        return 1;
    }
    printf("renomeado\n");
}
```
