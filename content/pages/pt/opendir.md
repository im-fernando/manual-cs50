---
title: opendir
summary: abrir uma pasta para listar o conteúdo
header: dirent.h
section: 3
seeAlso: [readdir, closedir, 3/perror]
---

# @name

opendir - abrir uma pasta para listar o conteúdo

# @synopsis

## Arquivo de cabeçalho

```c
#include <dirent.h>
```

## Protótipo

```c
DIR *opendir(string caminho);
```

# @description

Esta função abre a pasta em `caminho` e devolve um ponteiro usado por [readdir](man:readdir) para percorrer o que há dentro dela.

Toda pasta aberta deve ser fechada com [closedir](man:closedir).

# @return-value

Devolve o ponteiro da pasta aberta, ou `NULL` em caso de erro.

# @example

```c
#include <dirent.h>
#include <stdio.h>

int main(void)
{
    DIR *pasta = opendir(".");
    if (pasta == NULL)
    {
        perror("opendir");
        return 1;
    }
    closedir(pasta);
}
```
