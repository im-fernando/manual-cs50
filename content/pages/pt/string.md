---
title: string
summary: visão geral das funções de texto
header: strings.h
section: 3
seeAlso: [3/strlen, 3/strcmp, 3/strcpy, 3/strstr]
---

# @name

string - visão geral das funções de texto

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
#include <string.h>
#include <strings.h>
```

# @description

Esta é uma página de apresentação, não uma função: ela reúne as operações de texto da biblioteca padrão.

Em C, uma `string` é uma sequência de caracteres terminada por `\0`. É esse zero final que diz onde o texto acaba, e é ele que a maioria das funções procura — por isso, esquecer de reservar espaço para ele é uma das causas mais comuns de programa quebrado.

As operações mais usadas:

| Para | Use |
| --- | --- |
| medir | [strlen](man:3/strlen) |
| comparar | [strcmp](man:3/strcmp), [strncmp](man:3/strncmp), [strcasecmp](man:strcasecmp) |
| copiar | [strcpy](man:3/strcpy), [strncpy](man:3/strncpy), [strdup](man:3/strdup) |
| juntar | [strcat](man:3/strcat), [strncat](man:3/strncat) |
| procurar | [strchr](man:3/strchr), [strrchr](man:3/strrchr), [strstr](man:3/strstr) |
| quebrar em pedaços | [strtok](man:3/strtok), [strsep](man:3/strsep) |
| trabalhar com bytes | [memcpy](man:3/memcpy), [memmove](man:3/memmove), [memset](man:3/memset), [memcmp](man:3/memcmp) |

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *s = "ola, mundo";
    printf("%lu caracteres\n", strlen(s));
}
```
