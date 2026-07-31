---
title: wmempcpy
summary: copiar caracteres largos e receber o fim da cópia
header: string.h
section: 3
seeAlso: [mempcpy, memcpy]
---

# @name

wmempcpy - copiar caracteres largos e receber o fim da cópia

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
wchar_t *wmempcpy(wchar_t *destino, const wchar_t *origem, size_t n);
```

# @description

Esta função é a versão de [mempcpy](man:mempcpy) para caracteres largos (`wchar_t`), usados para representar texto de qualquer alfabeto. Copia `n` caracteres e devolve o endereço logo após o último.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `destino + n`.

# @example

```c
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    wchar_t destino[8];
    wmempcpy(destino, L"ola", 4);
    printf("%ls\n", destino);
}
```
