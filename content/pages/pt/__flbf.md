---
title: __flbf
summary: verificar se um arquivo grava a cada linha
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__flbf - verificar se um arquivo grava a cada linha

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
int __flbf(FILE *arquivo);
```

# @description

Esta função informa se o `arquivo` está no modo que entrega os dados a cada quebra de linha, o mesmo que [setlinebuf](man:setlinebuf) configura.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um valor diferente de zero se o arquivo grava a cada linha, e `0` caso contrário.

# @example

```c
#include <stdio.h>
#include <stdio_ext.h>

int main(void)
{
    printf("ola");
    printf("\n%lu byte(s) pendentes\n", (unsigned long) __fpending(stdout));
}
```
