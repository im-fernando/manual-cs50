---
title: asctime
summary: converter uma data já separada em um texto pronto
header: time.h
section: 3
seeAlso: [ctime, localtime, gmtime, strftime]
---

# @name

asctime - converter uma data já separada em um texto pronto

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
string asctime(const struct tm *data);
```

# @description

Esta função faz o mesmo que [ctime](man:ctime), mas parte de uma data já separada em campos por [localtime](man:localtime) ou [gmtime](man:gmtime).

# @return-value

Devolve o texto formatado. A memória é da biblioteca e é reaproveitada na chamada seguinte.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    printf("%s", asctime(localtime(&agora)));
}
```
