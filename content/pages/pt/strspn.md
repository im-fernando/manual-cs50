---
title: strspn
summary: medir o trecho inicial formado só por certos caracteres
header: string.h
section: 3
seeAlso: [strcspn, strpbrk, strlen]
---

# @name

strspn - medir o trecho inicial formado só por certos caracteres

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
size_t strspn(string s, string permitidos);
```

# @description

Esta função conta quantos caracteres, a partir do começo de `s`, pertencem ao conjunto `permitidos`. A contagem para no primeiro caractere que não está no conjunto.

Se o resultado for igual ao comprimento de `s`, a `string` inteira é formada apenas por caracteres permitidos.

# @return-value

Devolve o comprimento do trecho inicial aceito.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *s = "12345abc";
    printf("%lu digitos no comeco\n", strspn(s, "0123456789"));
}
```
