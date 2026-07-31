---
title: system
summary: executar um comando do terminal
header: stdlib.h
section: 3
seeAlso: [exit, getenv]
---

# @name

system - executar um comando do terminal

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int system(string comando);
```

# @description

Esta função entrega `comando` ao interpretador de comandos do sistema e espera ele terminar, como se você tivesse digitado a linha no terminal.

Nunca monte esse comando com texto vindo de quem usa o programa: seria abrir a porta para executarem qualquer coisa na sua máquina.

# @return-value

Devolve o código de saída do comando, ou `-1` se não for possível executá-lo.

# @example

```c
#include <stdlib.h>

int main(void)
{
    system("date");
}
```
