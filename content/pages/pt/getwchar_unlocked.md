---
title: getwchar_unlocked
summary: ler um caractere largo do teclado, sem travar
header: stdio.h
section: 3
seeAlso: [getwc, flockfile, unlocked_stdio]
---

# @name

getwchar_unlocked - ler um caractere largo do teclado, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
wint_t getwchar_unlocked(void);
```

# @description

Esta função faz o mesmo que [getwc](man:getwc).

Esta é a variante sem travamento: ela pula a reserva do arquivo que as demais fazem automaticamente. Só use dentro de um trecho protegido por [flockfile](man:flockfile), ou em programas de uma linha de execução só.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve o caractere lido, ou `WEOF` no fim da entrada ou em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    flockfile(stdout);
    // ... chamadas a getwchar_unlocked ...
    funlockfile(stdout);
}
```
