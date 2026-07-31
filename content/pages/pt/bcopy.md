---
title: bcopy
summary: copiar bytes entre áreas da memória (obsoleta)
header: strings.h
section: 3
seeAlso: [memmove, memcpy, bzero]
---

# @name

bcopy - copiar bytes entre áreas da memória (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
void bcopy(const void *origem, void *destino, size_t n);
```

# @description

Esta função copia `n` bytes de `origem` para `destino`, funcionando mesmo quando as áreas se sobrepõem. Repare que a ordem dos argumentos é o contrário da de [memcpy](man:memcpy).

Ela é obsoleta: prefira [memmove](man:memmove).

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    char origem[] = "ola";
    char destino[4];
    bcopy(origem, destino, 4);
    printf("%s\n", destino);
}
```
