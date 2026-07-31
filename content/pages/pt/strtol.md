---
title: strtol
summary: converter uma `string` em um `long`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [atoi, atol, strtod]
---

# @name

strtol - converter uma `string` em um `long`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long strtol(string s, char **resto, int base);
```

# @description

Esta função lê um número inteiro no começo de `s` e o devolve como um `long`.

É a versão cuidadosa de [atoi](man:atoi): se `resto` não for `NULL`, ela guarda ali o endereço do primeiro caractere que não fez parte do número, o que permite saber se a `string` inteira era mesmo um número.

A `base` diz em que sistema o número está escrito: `10` para decimal, `16` para hexadecimal, ou `0` para deixar a função deduzir pelo prefixo (`0x` para hexadecimal, `0` para octal).

# @return-value

Devolve o número lido. Em caso de estouro, devolve `LONG_MAX` ou `LONG_MIN` e registra o erro em `errno`.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    string s = get_string("Um numero: ");
    char *resto;
    long n = strtol(s, &resto, 10);
    if (*resto != '\0')
    {
        printf("Isso nao e um numero valido.\n");
        return 1;
    }
    printf("%li\n", n * 2);
}
```
