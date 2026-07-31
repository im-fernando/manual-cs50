---
title: sys_errlist
summary: tabela com as descrições dos códigos de erro (obsoleta)
header: stdio.h
section: 3
seeAlso: [3/strerror, sys_nerr, 3/perror]
---

# @name

sys_errlist - tabela com as descrições dos códigos de erro (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
extern const char *const sys_errlist[];
```

# @description

Esta é uma tabela, não uma função: `sys_errlist[codigo]` dá a descrição de um código de erro.

Ela é obsoleta e não existe em todo sistema; além disso, um índice fora da faixa quebra o programa. Use [strerror](man:3/strerror), que trata esses casos.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", strerror(2));
}
```
