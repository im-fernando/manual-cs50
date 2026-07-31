---
title: __fpending
summary: descobrir quanto ainda não foi gravado
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__fpending - descobrir quanto ainda não foi gravado

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
size_t __fpending(FILE *arquivo);
```

# @description

Esta função devolve quantos bytes já foram escritos no `arquivo` mas ainda esperam para ir ao destino. Um [fflush](man:fflush) zera essa conta.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve a quantidade de bytes pendentes.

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
