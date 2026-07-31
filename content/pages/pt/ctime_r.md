---
title: ctime_r
summary: converter um instante em texto, em uma área sua
header: time.h
section: 3
seeAlso: [ctime, asctime_r, strftime]
---

# @name

ctime_r - converter um instante em texto, em uma área sua

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
string ctime_r(const time_t *instante, string destino);
```

# @description

Esta função faz o mesmo que [ctime](man:ctime), escrevendo em `destino`, que precisa ter pelo menos 26 bytes.

O sufixo `_r` indica que o resultado vai para uma área que você fornece, em vez de memória interna da biblioteca. Isso evita que uma chamada sobrescreva o resultado da outra, situação que aparece em programas com várias linhas de execução ou quando se guarda o resultado para usar depois.

# @return-value

Devolve `destino`, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    char texto[26];
    ctime_r(&agora, texto);
    printf("%s", texto);
}
```
