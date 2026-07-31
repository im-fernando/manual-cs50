---
title: fgetpos
summary: guardar a posição atual de um arquivo
header: stdio.h
section: 3
seeAlso: [fsetpos, ftell, fseek]
---

# @name

fgetpos - guardar a posição atual de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fgetpos(FILE *arquivo, fpos_t *posicao);
```

# @description

Esta função guarda em `posicao` a posição atual do `arquivo`, em um formato opaco que pode ser devolvido depois a [fsetpos](man:fsetpos).

É a alternativa portátil a [ftell](man:ftell) quando o arquivo é enorme ou usa uma codificação de caracteres com estado.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero em caso de erro.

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

    fpos_t marca;
    fgetpos(arquivo, &marca);
    fgetc(arquivo);
    fsetpos(arquivo, &marca);
    fclose(arquivo);
}
```
