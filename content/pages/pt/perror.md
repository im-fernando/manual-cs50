---
title: perror
summary: mostrar a mensagem do último erro
header: stdio.h
section: 3
seeAlso: [strerror, fopen, exit]
---

# @name

perror - mostrar a mensagem do último erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void perror(string mensagem);
```

# @description

Esta função escreve na saída de erros a sua `mensagem`, seguida de dois-pontos e da descrição do último erro registrado pelo sistema em `errno`.

É o jeito mais curto de explicar por que algo falhou, sem precisar chamar [strerror](man:strerror) na mão.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("nao-existe.txt", "r");
    if (arquivo == NULL)
    {
        perror("nao-existe.txt");
        return 1;
    }
    fclose(arquivo);
}
```
