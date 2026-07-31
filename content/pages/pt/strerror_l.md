---
title: strerror_l
summary: descrever um código de erro em um idioma específico
header: string.h
section: 3
seeAlso: [strerror, strerror_r]
---

# @name

strerror_l - descrever um código de erro em um idioma específico

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strerror_l(int erro, locale_t idioma);
```

# @description

Esta função devolve a descrição do código `erro` no `idioma` indicado, em vez de usar o idioma configurado no programa.

Serve, por exemplo, para um servidor que precisa registrar mensagens sempre em inglês, mas responder a quem usa em outra língua.

# @return-value

Devolve a descrição do erro no idioma pedido.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    locale_t idioma = newlocale(LC_ALL_MASK, "C", (locale_t) 0);
    printf("%s\n", strerror_l(2, idioma));
    freelocale(idioma);
}
```
