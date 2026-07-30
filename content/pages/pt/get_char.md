---
title: get_char
summary: pedir um `char` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_double, get_float, get_int, get_long, get_string, printf]
---

# @name

get_char - pedir um `char` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
char get_char(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar um único caractere.

Enquanto a pessoa digitar algo diferente de exatamente um caractere, a pergunta é
repetida.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

# @return-value

Devolve o caractere digitado como um `char`.

Se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo), devolve `CHAR_MAX`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    char c = get_char("Digite uma letra: ");
    printf("Voce digitou %c\n", c);
}
```
