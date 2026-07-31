---
title: clearenv
summary: apagar todas as variáveis de ambiente
header: stdlib.h
section: 3
seeAlso: [setenv, getenv, unsetenv]
---

# @name

clearenv - apagar todas as variáveis de ambiente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int clearenv(void);
```

# @description

Esta função esvazia o ambiente do programa. É usada por quem vai iniciar outro processo e quer que ele comece com um ambiente controlado, sem herdar nada — prática comum em programas que rodam com privilégios.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    clearenv();
    setenv("PATH", "/usr/bin:/bin", 1);
    printf("%s\n", getenv("PATH"));
}
```
