---
title: fputs_unlocked
summary: escrever uma `string` em um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fputs, flockfile, unlocked_stdio]
---

# @name

fputs_unlocked - escrever uma `string` em um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fputs_unlocked(string s, FILE *arquivo);
```

# @description

Esta função faz exatamente o que [fputs](man:fputs) faz.

Esta é a variante sem travamento: ela pula a reserva do arquivo que a versão comum faz automaticamente a cada operação. A economia só compensa dentro de um laço apertado, e o trecho precisa estar protegido por [flockfile](man:flockfile) se o programa tiver mais de uma linha de execução.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um número não negativo em caso de sucesso, ou `EOF` em caso de erro.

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
