---
title: __freading
summary: verificar se a última operação foi de leitura
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__freading - verificar se a última operação foi de leitura

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
int __freading(FILE *arquivo);
```

# @description

Esta função informa se a última operação no `arquivo` foi uma leitura, ou se ele só permite ler. Em arquivos abertos para leitura e escrita, é isso que diz para que lado ele está no momento.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um valor diferente de zero se a última operação foi de leitura, e `0` caso contrário.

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
