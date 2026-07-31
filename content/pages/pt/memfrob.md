---
title: memfrob
summary: embaralhar bytes de forma reversível
header: string.h
section: 3
seeAlso: [memset, strfry]
---

# @name

memfrob - embaralhar bytes de forma reversível

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memfrob(void *area, size_t n);
```

# @description

Esta função aplica uma operação de "ou exclusivo" com o número 42 a cada um dos `n` bytes de `area`.

Chamá-la duas vezes devolve o conteúdo original. **Isto não é criptografia** e não protege nada: serve, no máximo, para deixar dados ilegíveis a olho nu.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `area`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char texto[] = "segredo";
    memfrob(texto, 7);
    memfrob(texto, 7);
    printf("%s\n", texto);
}
```
