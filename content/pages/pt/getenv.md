---
title: getenv
summary: ler uma variável de ambiente
header: stdlib.h
section: 3
seeAlso: [exit]
---

# @name

getenv - ler uma variável de ambiente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
string getenv(string nome);
```

# @description

Esta função devolve o valor da variável de ambiente chamada `nome`, como `HOME`, `PATH` ou `USER`. São valores que o sistema entrega ao programa quando ele começa.

# @return-value

Devolve o valor da variável, ou `NULL` se ela não existir. Não libere esse ponteiro nem escreva nele.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *casa = getenv("HOME");
    printf("%s\n", casa != NULL ? casa : "sem HOME");
}
```
