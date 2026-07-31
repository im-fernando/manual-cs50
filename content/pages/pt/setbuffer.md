---
title: setbuffer
summary: definir a área de acúmulo de um arquivo, com tamanho escolhido
header: stdio.h
section: 3
seeAlso: [setbuf, setvbuf, setlinebuf]
---

# @name

setbuffer - definir a área de acúmulo de um arquivo, com tamanho escolhido

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void setbuffer(FILE *arquivo, string area, size_t tamanho);
```

# @description

Esta função funciona como [setbuf](man:setbuf), mas deixa você escolher o `tamanho` da área em vez de exigir `BUFSIZ`.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    char area[256];
    setbuffer(stdout, area, sizeof(area));
    printf("ok\n");
}
```
