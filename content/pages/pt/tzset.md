---
title: tzset
summary: carregar a configuração de fuso horário
header: time.h
section: 3
seeAlso: [tzname, timezone, daylight, localtime]
---

# @name

tzset - carregar a configuração de fuso horário

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
void tzset(void);
```

# @description

Esta função lê a variável de ambiente `TZ` — ou a configuração do sistema, se ela não existir — e preenche as variáveis [tzname](man:tzname), [timezone](man:timezone) e [daylight](man:daylight).

Funções como [localtime](man:localtime) já a chamam sozinhas; você só precisa dela se mudar `TZ` durante a execução.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    setenv("TZ", "America/Sao_Paulo", 1);
    tzset();
    printf("%s\n", tzname[0]);
}
```
