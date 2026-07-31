---
title: setlinebuf
summary: fazer um arquivo gravar a cada linha
header: stdio.h
section: 3
seeAlso: [setvbuf, setbuf, fflush]
---

# @name

setlinebuf - fazer um arquivo gravar a cada linha

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void setlinebuf(FILE *arquivo);
```

# @description

Esta função faz o `arquivo` entregar o que foi escrito a cada quebra de linha. Equivale a `setvbuf(arquivo, NULL, _IOLBF, 0)`.

É útil quando a saída do programa vai para um arquivo ou para outro programa e você quer acompanhar o progresso linha a linha.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    setlinebuf(stdout);
    for (int i = 0; i < 3; i++)
    {
        printf("linha %i\n", i);
    }
}
```
