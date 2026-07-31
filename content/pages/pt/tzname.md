---
title: tzname
summary: os nomes do fuso horário atual
header: time.h
section: 3
seeAlso: [tzset, timezone, daylight]
---

# @name

tzname - os nomes do fuso horário atual

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
extern char *tzname[2];
```

# @description

Esta é uma tabela de duas posições, não uma função: `tzname[0]` traz a sigla do fuso em horário normal e `tzname[1]`, a do horário de verão, quando existe.

Ela é preenchida por [tzset](man:tzset), chamada automaticamente pelas funções de data.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    tzset();
    printf("%s / %s\n", tzname[0], tzname[1]);
}
```
