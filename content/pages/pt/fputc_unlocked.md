---
title: fputc_unlocked
summary: escrever um caractere em um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fputc, flockfile, unlocked_stdio]
---

# @name

fputc_unlocked - escrever um caractere em um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fputc_unlocked(int c, FILE *arquivo);
```

# @description

Esta função faz exatamente o que [fputc](man:fputc) faz.

Esta é a variante sem travamento: ela pula a reserva do arquivo que a versão comum faz automaticamente a cada operação. A economia só compensa dentro de um laço apertado, e o trecho precisa estar protegido por [flockfile](man:flockfile) se o programa tiver mais de uma linha de execução.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o caractere escrito, ou `EOF` em caso de erro.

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
