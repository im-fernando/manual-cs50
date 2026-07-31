---
title: fcloseall
summary: fechar todos os arquivos abertos
header: stdio.h
section: 3
seeAlso: [fclose, fflush]
---

# @name

fcloseall - fechar todos os arquivos abertos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fcloseall(void);
```

# @description

Esta função grava o que estiver pendente e fecha todos os arquivos abertos pelo programa, inclusive a entrada e a saída padrão.

Como os arquivos já são fechados sozinhos ao fim do programa, ela quase nunca é necessária.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` se todos foram fechados, ou `EOF` se algum falhou.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("/tmp/teste.txt", "w");
    if (arquivo == NULL)
    {
        return 1;
    }
    fprintf(arquivo, "ola\n");
    fcloseall();
}
```
