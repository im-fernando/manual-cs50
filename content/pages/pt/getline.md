---
title: getline
summary: ler uma linha inteira, reservando a memória necessária
header: stdio.h
section: 3
seeAlso: [fgets, free, get_string]
---

# @name

getline - ler uma linha inteira, reservando a memória necessária

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
ssize_t getline(char **linha, size_t *tamanho, FILE *arquivo);
```

# @description

Esta função lê uma linha inteira do `arquivo`, incluindo a quebra de linha, e reserva sozinha a memória necessária — sem o limite fixo de [fgets](man:fgets).

Comece com `linha` valendo `NULL` e `tamanho` valendo `0`: a função reserva o espaço na primeira chamada e reaproveita nas seguintes, aumentando se precisar. Ao terminar, libere `linha` com [free](man:free).

Ela é POSIX, não faz parte do C padrão.

# @return-value

Devolve quantos caracteres foram lidos, ou `-1` no fim do arquivo ou em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    FILE *arquivo = fopen("texto.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    char *linha = NULL;
    size_t tamanho = 0;
    while (getline(&linha, &tamanho, arquivo) != -1)
    {
        printf("%s", linha);
    }
    free(linha);
    fclose(arquivo);
}
```
