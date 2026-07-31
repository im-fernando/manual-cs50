---
title: daylight
summary: indica se o fuso local tem horário de verão
header: time.h
section: 3
seeAlso: [tzset, tzname, timezone, localtime]
---

# @name

daylight - indica se o fuso local tem horário de verão

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
extern int daylight;
```

# @description

Esta é uma variável, não uma função: vale um valor diferente de zero se o fuso configurado prevê horário de verão em alguma época do ano.

Ela **não** diz se o horário de verão está em vigor agora — para isso, olhe o campo `tm_isdst` da estrutura devolvida por [localtime](man:localtime). É preenchida por [tzset](man:tzset).

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    tzset();
    printf("%s\n", daylight ? "tem horario de verao" : "nao tem");
}
```
