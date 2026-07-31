---
title: __fpurge
summary: descartar o que está acumulado em um arquivo
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__fpurge - descartar o que está acumulado em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
void __fpurge(FILE *arquivo);
```

# @description

Esta função joga fora o que está acumulado no `arquivo`, sem gravar — o contrário de [fflush](man:fflush). É a versão desta família da função [fpurge](man:fpurge).

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não devolve nada.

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
