---
title: stdio_ext
summary: visão geral das funções que espiam o estado interno de um `FILE`
header: stdio.h
section: 3
seeAlso: [__fbufsize, __fpending, setvbuf]
---

# @name

stdio_ext - visão geral das funções que espiam o estado interno de um `FILE`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
#include <stdio_ext.h>
```

# @description

Esta é uma página de apresentação, não uma função: ela reúne funções da glibc que revelam detalhes internos de um `FILE` — se ele está aberto para leitura ou escrita, quanto já se acumulou, qual o tamanho da área de acúmulo.

São ferramentas de quem escreve bibliotecas ou depura comportamento de entrada e saída; em um programa comum, raramente aparecem.

Entre elas: [__fbufsize](man:__fbufsize), [__fpending](man:__fpending), [__freadable](man:__freadable), [__fwritable](man:__fwritable), [__fpurge](man:__fpurge), [__fsetlocking](man:__fsetlocking).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <stdio_ext.h>

int main(void)
{
    printf("area de %lu bytes\n", (unsigned long) __fbufsize(stdout));
}
```
