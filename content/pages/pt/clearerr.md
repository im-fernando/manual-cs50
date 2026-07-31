---
title: clearerr
summary: limpar os indicadores de erro e de fim de arquivo
header: stdio.h
section: 3
seeAlso: [ferror, feof, rewind]
---

# @name

clearerr - limpar os indicadores de erro e de fim de arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void clearerr(FILE *arquivo);
```

# @description

Esta função desliga os indicadores consultados por [ferror](man:ferror) e [feof](man:feof), permitindo tentar de novo uma operação no `arquivo`.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    while (fgetc(arquivo) != EOF)
    {
        ;
    }
    clearerr(arquivo);
    rewind(arquivo);
    fclose(arquivo);
}
```
