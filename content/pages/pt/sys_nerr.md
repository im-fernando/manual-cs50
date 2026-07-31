---
title: sys_nerr
summary: quantidade de entradas da tabela de erros (obsoleta)
header: stdio.h
section: 3
seeAlso: [sys_errlist, 3/strerror]
---

# @name

sys_nerr - quantidade de entradas da tabela de erros (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
extern int sys_nerr;
```

# @description

Esta é uma variável, não uma função: diz quantas entradas tem a tabela [sys_errlist](man:sys_errlist).

Ela existia para validar um código antes de consultar a tabela. Como a tabela é obsoleta, esta variável também é: prefira [strerror](man:3/strerror) ou [strerrorname_np](man:3/strerrorname_np).

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", strerror(1));
}
```
