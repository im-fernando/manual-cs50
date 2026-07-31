---
title: readdir
summary: ler o próximo item de uma pasta
header: dirent.h
section: 3
seeAlso: [opendir, closedir, 3/strcmp]
---

# @name

readdir - ler o próximo item de uma pasta

# @synopsis

## Arquivo de cabeçalho

```c
#include <dirent.h>
```

## Protótipo

```c
struct dirent *readdir(DIR *pasta);
```

# @description

Esta função devolve o próximo item da `pasta` aberta com [opendir](man:opendir), um por chamada. O nome do item fica no campo `d_name`.

A ordem não é alfabética: é a ordem em que o sistema de arquivos guardou os itens. E os nomes `.` e `..` também aparecem.

# @return-value

Devolve um ponteiro para o próximo item, ou `NULL` quando acabam os itens ou ocorre erro. A memória é reaproveitada a cada chamada.

# @example

```c
#include <dirent.h>
#include <stdio.h>

int main(void)
{
    DIR *pasta = opendir(".");
    if (pasta == NULL)
    {
        return 1;
    }

    struct dirent *item;
    while ((item = readdir(pasta)) != NULL)
    {
        printf("%s\n", item->d_name);
    }
    closedir(pasta);
}
```
