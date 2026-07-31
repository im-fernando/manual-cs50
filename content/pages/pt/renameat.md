---
title: renameat
summary: renomear um arquivo a partir de pastas abertas
header: stdio.h
section: 2
seeAlso: [2/rename, renameat2, 3/remove]
---

# @name

renameat - renomear um arquivo a partir de pastas abertas

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int renameat(int pastaAntiga, string antigo, int pastaNova, string novo);
```

# @description

Esta função renomeia um arquivo como [rename](man:2/rename), mas interpreta caminhos relativos a partir de descritores de pastas já abertas, em vez da pasta atual do programa.

Isso evita uma classe de problemas em que a pasta muda de lugar no meio da operação. Passando `AT_FDCWD`, o comportamento é o de `rename`.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <fcntl.h>
#include <stdio.h>

int main(void)
{
    if (renameat(AT_FDCWD, "a.txt", AT_FDCWD, "b.txt") == -1)
    {
        perror("renameat");
        return 1;
    }
}
```
