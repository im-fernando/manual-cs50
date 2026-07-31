---
title: getw
summary: ler um `int` cru de um arquivo
header: stdio.h
section: 3
seeAlso: [putw, fread, fgetc]
---

# @name

getw - ler um `int` cru de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int getw(FILE *arquivo);
```

# @description

Esta função lê de uma vez os bytes de um `int` do `arquivo`, sem qualquer conversão.

O formato depende da máquina: um arquivo escrito assim em um computador pode não ser lido corretamente em outro. Para dados binários, prefira [fread](man:fread), que deixa o tamanho explícito.

# @return-value

Devolve o valor lido, ou `EOF` no fim do arquivo ou em caso de erro — o que é ambíguo, já que `EOF` também pode ser um valor válido. Confirme com [ferror](man:ferror).

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("numeros.bin", "rb");
    if (arquivo == NULL)
    {
        return 1;
    }
    printf("%i\n", getw(arquivo));
    fclose(arquivo);
}
```
