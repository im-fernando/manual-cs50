---
title: fgets_unlocked
summary: ler uma linha de um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fgets, flockfile, unlocked_stdio]
---

# @name

fgets_unlocked - ler uma linha de um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string fgets_unlocked(string destino, int tamanho, FILE *arquivo);
```

# @description

Esta função faz exatamente o que [fgets](man:fgets) faz.

Esta é a variante sem travamento: ela pula a reserva do arquivo que a versão comum faz automaticamente a cada operação. A economia só compensa dentro de um laço apertado, e o trecho precisa estar protegido por [flockfile](man:flockfile) se o programa tiver mais de uma linha de execução.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `destino`, ou `NULL` no fim do arquivo ou em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    flockfile(stdin);
    int c;
    while ((c = getc_unlocked(stdin)) != EOF)
    {
        putchar_unlocked(c);
    }
    funlockfile(stdin);
}
```
