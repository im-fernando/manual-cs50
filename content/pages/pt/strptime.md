---
title: strptime
summary: ler uma data escrita em texto
header: time.h
section: 3
seeAlso: [strftime, mktime, localtime]
---

# @name

strptime - ler uma data escrita em texto

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
string strptime(string texto, string formato, struct tm *destino);
```

# @description

Esta função faz o caminho inverso de [strftime](man:strftime): lê uma data escrita em `texto`, conforme o `formato`, e preenche os campos de `destino`.

Os códigos são os mesmos — `%d` para o dia, `%m` para o mês, `%Y` para o ano, `%H:%M` para a hora. Campos que o formato não mencionar ficam como estavam, então zere a estrutura antes.

# @return-value

Devolve um ponteiro para o primeiro caractere não consumido do `texto`, ou `NULL` se ele não combinar com o formato.

# @example

```c
#define _XOPEN_SOURCE
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct tm data = {0};
    if (strptime("25/12/2026", "%d/%m/%Y", &data) == NULL)
    {
        printf("formato invalido\n");
        return 1;
    }
    printf("%i\n", data.tm_year + 1900);
}
```
