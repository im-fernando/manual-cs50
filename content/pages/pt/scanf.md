---
title: scanf
summary: ler dados digitados pela pessoa usuária
header: stdio.h
section: 3
seeAlso: [printf, fscanf, get_int, get_string]
---

# @name

scanf - ler dados digitados pela pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int scanf(string formato, ...);
```

# @description

Esta função lê o que a pessoa digita e guarda os valores nas variáveis cujos endereços você passar. O `formato` diz o que esperar: `%i` para um `int`, `%f` para um `float`, `%c` para um `char`, e assim por diante.

Repare no `&` antes do nome de cada variável: é ele que passa o endereço, para que a função consiga escrever ali dentro.

No CS50, prefira [get_int](man:get_int), [get_string](man:get_string) e as demais funções da `cs50.h`: elas cuidam sozinhas dos casos em que a pessoa digita algo inesperado.

# @return-value

Devolve quantos valores foram lidos com sucesso, ou `EOF` se a leitura terminou antes de qualquer valor ser lido.

# @example

```c
#include <stdio.h>

int main(void)
{
    int n;
    printf("Um numero: ");
    if (scanf("%i", &n) == 1)
    {
        printf("O dobro e %i\n", n * 2);
    }
}
```
