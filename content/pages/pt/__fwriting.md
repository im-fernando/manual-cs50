---
title: __fwriting
summary: verificar se a última operação foi de escrita
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__fwriting - verificar se a última operação foi de escrita

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
int __fwriting(FILE *arquivo);
```

# @description

Esta função informa se a última operação no `arquivo` foi uma escrita, ou se ele só permite escrever.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um valor diferente de zero se a última operação foi de escrita, e `0` caso contrário.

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
