---
title: strftime
summary: formatar uma data como texto
header: time.h
section: 3
seeAlso: [localtime, 2/time, printf]
---

# @name

strftime - formatar uma data como texto

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
size_t strftime(string destino, size_t tamanho, string formato,
                const struct tm *data);
```

# @description

Esta função escreve em `destino` a `data` formatada conforme o `formato`, sem nunca passar de `tamanho` bytes.

O formato usa códigos que começam com `%`, entre eles:

| Código | Significado |
| --- | --- |
| `%d` | dia do mês |
| `%m` | mês |
| `%Y` | ano com quatro dígitos |
| `%H` | hora, de 00 a 23 |
| `%M` | minutos |
| `%S` | segundos |
| `%A` | dia da semana por extenso |

# @return-value

Devolve quantos caracteres foram escritos, sem contar o `\0`, ou `0` se o texto não coube.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    char texto[64];
    strftime(texto, sizeof(texto), "%d/%m/%Y %H:%M", localtime(&agora));
    printf("%s\n", texto);
}
```
