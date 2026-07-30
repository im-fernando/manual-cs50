---
title: get_float
summary: pedir um `float` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_char, get_double, get_int, get_long, get_string, printf]
---

# @name

get_float - pedir um `float` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
float get_float(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar um número real, isto é,
um número que pode ter casas decimais. Um `float` guarda menos casas do que um `double`;
quando precisar de mais precisão, use [get_double](man:get_double).

Enquanto o que for digitado não puder ser lido como um `float`, a pergunta é repetida.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

# @return-value

Devolve o número digitado como um `float`.

Se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo), devolve `FLT_MAX`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    float altura = get_float("Sua altura em metros: ");
    printf("%.2f\n", altura);
}
```
