---
title: atexit
summary: registrar uma função para rodar ao fim do programa
header: stdlib.h
section: 3
seeAlso: [exit, abort]
---

# @name

atexit - registrar uma função para rodar ao fim do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int atexit(void (*funcao)(void));
```

# @description

Esta função registra uma `funcao` para ser chamada automaticamente quando o programa terminar normalmente, seja pelo fim do `main`, seja por [exit](man:exit).

São executadas na ordem inversa do registro — a última registrada roda primeiro. É assim que a própria CS50 Library libera a memória das funções `get_*`.

Encerramentos anormais, como [abort](man:abort), não disparam essas funções.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero se não for possível registrar.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

void despedida(void)
{
    printf("ate mais\n");
}

int main(void)
{
    atexit(despedida);
    printf("trabalhando...\n");
}
```
