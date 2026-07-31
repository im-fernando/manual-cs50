---
title: rewind
summary: voltar ao começo de um arquivo
header: stdio.h
section: 3
seeAlso: [fseek, ftell, feof]
---

# @name

rewind - voltar ao começo de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void rewind(FILE *arquivo);
```

# @description

Esta função devolve o cursor do `arquivo` para o começo, além de limpar o indicador de erro. Equivale a `fseek(arquivo, 0, SEEK_SET)`, e serve para ler o mesmo arquivo uma segunda vez.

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

    fgetc(arquivo);
    rewind(arquivo);
    printf("De volta ao byte %li\n", ftell(arquivo));
    fclose(arquivo);
}
```
