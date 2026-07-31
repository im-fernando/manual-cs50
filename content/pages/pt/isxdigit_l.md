---
title: isxdigit_l
summary: verificar se um caractere é um algarismo hexadecimal, em um idioma específico
header: ctype.h
section: 3
seeAlso: [isxdigit, tolower_l, toupper_l]
---

# @name

isxdigit_l - verificar se um caractere é um algarismo hexadecimal, em um idioma específico

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isxdigit_l(int c, locale_t idioma);
```

# @description

Esta função responde à mesma pergunta que [isxdigit](man:isxdigit).

O sufixo `_l` indica que a decisão usa o `idioma` que você passar, em vez do idioma configurado no programa. Isso importa porque a resposta muda conforme a língua: em turco, por exemplo, a versão maiúscula de `i` não é `I`.

O `idioma` vem de `newlocale`, de `locale.h`, e deve ser liberado depois com `freelocale`. Se você não tem esse tipo de necessidade, use a versão sem o sufixo.

# @return-value

Devolve um valor diferente de zero (verdadeiro) quando a resposta é sim, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <locale.h>
#include <stdio.h>

int main(void)
{
    locale_t idioma = newlocale(LC_ALL_MASK, "pt_BR.UTF-8", (locale_t) 0);
    printf("%i\n", isxdigit_l('a', idioma) != 0);
    freelocale(idioma);
}
```
