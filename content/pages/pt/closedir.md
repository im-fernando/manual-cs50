---
title: closedir
summary: fechar uma pasta
header: dirent.h
section: 3
seeAlso: [opendir, readdir]
---

# @name

closedir - fechar uma pasta

# @synopsis

## Arquivo de cabeçalho

```c
#include <dirent.h>
```

## Protótipo

```c
int closedir(DIR *pasta);
```

# @description

Esta função fecha uma pasta aberta com [opendir](man:opendir), liberando os recursos usados para percorrê-la.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <dirent.h>

int main(void)
{
    DIR *pasta = opendir(".");
    if (pasta == NULL)
    {
        return 1;
    }
    closedir(pasta);
}
```
