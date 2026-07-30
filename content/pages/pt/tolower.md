---
title: tolower
summary: converter um `char` para minúsculo
header: ctype.h
section: 3
seeAlso: [toupper, islower, isupper]
---

# @name

tolower - converter um `char` para minúsculo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int tolower(int c);
```

# @description

Esta função converte `c` para a versão minúscula, quando existe uma. Se `c` não for uma letra maiúscula, ela devolve `c` sem alteração.

Repare que a função **não** altera o caractere no lugar: ela devolve o novo valor, que você precisa usar ou guardar em algum lugar.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve a versão minúscula de `c`, ou o próprio `c` se não houver conversão a fazer.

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
        printf("%c", tolower(s[i]));
    }
    printf("\n");
}
```
