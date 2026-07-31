---
title: asctime_r
summary: converter uma data separada em texto, em uma área sua
header: time.h
section: 3
seeAlso: [asctime, ctime_r, strftime]
---

# @name

asctime_r - converter uma data separada em texto, em uma área sua

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
string asctime_r(const struct tm *data, string destino);
```

# @description

Esta função faz o mesmo que [asctime](man:asctime), escrevendo em `destino`, que precisa ter pelo menos 26 bytes.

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
    struct tm data;
    char texto[26];
    printf("%s", asctime_r(localtime_r(&agora, &data), texto));
}
```
