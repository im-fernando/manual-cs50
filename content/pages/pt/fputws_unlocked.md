---
title: fputws_unlocked
summary: escrever uma `string` larga em um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fputwc, flockfile, unlocked_stdio]
---

# @name

fputws_unlocked - escrever uma `string` larga em um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int fputws_unlocked(const wchar_t *s, FILE *arquivo);
```

# @description

Esta função faz o mesmo que [fputwc](man:fputwc).

Esta é a variante sem travamento: ela pula a reserva do arquivo que as demais fazem automaticamente. Só use dentro de um trecho protegido por [flockfile](man:flockfile), ou em programas de uma linha de execução só.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve um número não negativo em caso de sucesso, ou `WEOF` em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    flockfile(stdout);
    // ... chamadas a fputws_unlocked ...
    funlockfile(stdout);
}
```
