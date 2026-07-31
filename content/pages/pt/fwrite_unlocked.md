---
title: fwrite_unlocked
summary: escrever bytes em um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fwrite, flockfile, unlocked_stdio]
---

# @name

fwrite_unlocked - escrever bytes em um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
size_t fwrite_unlocked(const void *origem, size_t tamanho, size_t quantidade, FILE *arquivo);
```

# @description

Esta função faz exatamente o que [fwrite](man:fwrite) faz.

Esta é a variante sem travamento: ela pula a reserva do arquivo que a versão comum faz automaticamente a cada operação. A economia só compensa dentro de um laço apertado, e o trecho precisa estar protegido por [flockfile](man:flockfile) se o programa tiver mais de uma linha de execução.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve quantos blocos foram escritos de fato.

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
