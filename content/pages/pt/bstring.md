---
title: bstring
summary: visão geral das funções que trabalham com bytes
header: string.h
section: 3
seeAlso: [memcpy, memset, memcmp, memchr]
---

# @name

bstring - visão geral das funções que trabalham com bytes

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
#include <string.h>
```

# @description

Esta é uma página de apresentação, não uma função: ela reúne as operações que trabalham com áreas de memória "cruas", medidas em bytes.

A diferença para as funções de `string` é que estas não param no `\0`: elas processam exatamente a quantidade de bytes que você pedir, o que as torna próprias para imagens, arquivos binários e vetores de qualquer tipo.

| Para | Use |
| --- | --- |
| copiar | [memcpy](man:memcpy), [memmove](man:memmove), [mempcpy](man:mempcpy) |
| preencher | [memset](man:memset) |
| comparar | [memcmp](man:memcmp) |
| procurar | [memchr](man:memchr), [memrchr](man:memrchr), [memmem](man:memmem) |

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    int origem[] = {1, 2, 3};
    int destino[3];
    memcpy(destino, origem, sizeof(origem));
    printf("%i\n", destino[2]);
}
```
