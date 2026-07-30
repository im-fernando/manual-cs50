---
title: toupper
summary: converter um `char` para maiúsculo
header: ctype.h
section: 3
seeAlso: [tolower, islower, isupper]
---

# @name

toupper - converter um `char` para maiúsculo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int toupper(int c);
```

# @description

Esta função converte `c` para a versão maiúscula, quando existe uma. Se `c` não for uma letra minúscula, ela devolve `c` sem alteração.

Repare que a função **não** altera o caractere no lugar: ela devolve o novo valor, que você precisa usar ou guardar em algum lugar.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve a versão maiúscula de `c`, ou o próprio `c` se não houver conversão a fazer.

# @example

```c
#include <ctype.h>
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string s = get_string("Texto: ");
    for (int i = 0; s[i] != '\0'; i++)
    {
        printf("%c", toupper(s[i]));
    }
    printf("\n");
}
```
