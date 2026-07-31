---
title: putw
summary: escrever um `int` cru em um arquivo
header: stdio.h
section: 3
seeAlso: [getw, fwrite, fputc]
---

# @name

putw - escrever um `int` cru em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int putw(int valor, FILE *arquivo);
```

# @description

Esta função escreve os bytes de um `int` direto no `arquivo`, sem conversão. É a contrapartida de [getw](man:getw) e carrega a mesma ressalva de portabilidade: prefira [fwrite](man:fwrite).

# @return-value

Devolve `0` em caso de sucesso, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("numeros.bin", "wb");
    if (arquivo == NULL)
    {
        return 1;
    }
    putw(42, arquivo);
    fclose(arquivo);
}
```
