---
title: assert
summary: checar uma suposição durante a execução
header: assert.h
section: 3
seeAlso: [exit]
---

# @name

assert - checar uma suposição durante a execução

# @synopsis

## Arquivo de cabeçalho

```c
#include <assert.h>
```

## Protótipo

```c
void assert(int expressao);
```

# @description

Esta macro checa se `expressao` é verdadeira. Se for, nada acontece e o programa segue.
Se for falsa, o programa é interrompido na hora, com uma mensagem indicando o arquivo e a
linha em que a checagem falhou.

Ela serve para deixar registrado no código aquilo que você acredita ser sempre verdade —
por exemplo, que um ponteiro não é `NULL` neste ponto. É uma ferramenta de depuração, e
não uma forma de tratar erros esperados; para esses, use um `if` de verdade.

Se o programa for compilado com `-DNDEBUG`, todas as checagens somem do código gerado.

# @return-value

Não devolve nada.

# @example

```c
#include <assert.h>
#include <stdlib.h>

int main(void)
{
    int *numeros = malloc(10 * sizeof(int));
    assert(numeros != NULL);
    free(numeros);
}
```
