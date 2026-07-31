---
title: strerrorname_np
summary: obter o nome da constante de um código de erro
header: string.h
section: 3
seeAlso: [strerrordesc_np, strerror]
---

# @name

strerrorname_np - obter o nome da constante de um código de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strerrorname_np(int erro);
```

# @description

Esta função devolve o nome da constante correspondente ao código `erro` — para o valor `2`, por exemplo, devolve `"ENOENT"`.

É o que se quer em mensagens voltadas a quem programa: o nome da constante é o que se procura na documentação.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o nome da constante, ou `NULL` se o código não for conhecido.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", strerrorname_np(2));
}
```
