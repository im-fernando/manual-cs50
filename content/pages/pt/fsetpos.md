---
title: fsetpos
summary: voltar a uma posição guardada de um arquivo
header: stdio.h
section: 3
seeAlso: [fgetpos, fseek, rewind]
---

# @name

fsetpos - voltar a uma posição guardada de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fsetpos(FILE *arquivo, const fpos_t *posicao);
```

# @description

Esta função leva o `arquivo` de volta a uma `posicao` guardada por [fgetpos](man:fgetpos). Também limpa o indicador de fim de arquivo.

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

    fpos_t inicio;
    fgetpos(arquivo, &inicio);
    fgetc(arquivo);
    fsetpos(arquivo, &inicio);
    fclose(arquivo);
}
```
