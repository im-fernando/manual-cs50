---
title: putenv
summary: definir uma variável de ambiente a partir de um texto
header: stdlib.h
section: 3
seeAlso: [setenv, getenv, unsetenv]
---

# @name

putenv - definir uma variável de ambiente a partir de um texto

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int putenv(string definicao);
```

# @description

Esta função acrescenta ao ambiente uma `definicao` escrita no formato `NOME=valor`.

Cuidado com uma diferença importante em relação a [setenv](man:setenv): o texto que você passa **passa a fazer parte** do ambiente, em vez de ser copiado. Se ele estiver em uma variável local que deixa de existir, o ambiente fica apontando para memória inválida. Na dúvida, use `setenv`.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    static char definicao[] = "CS50_MODO=treino";
    putenv(definicao);
    printf("%s\n", getenv("CS50_MODO"));
}
```
