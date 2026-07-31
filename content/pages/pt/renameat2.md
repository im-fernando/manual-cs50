---
title: renameat2
summary: renomear um arquivo com opções extras
header: stdio.h
section: 2
seeAlso: [renameat, 2/rename]
---

# @name

renameat2 - renomear um arquivo com opções extras

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int renameat2(int pastaAntiga, string antigo, int pastaNova, string novo,
              unsigned int opcoes);
```

# @description

Esta função estende [renameat](man:renameat) com opções: `RENAME_NOREPLACE` falha em vez de substituir um arquivo existente, e `RENAME_EXCHANGE` troca dois arquivos de nome em uma única operação, sem estado intermediário.

É específica do Linux e depende do sistema de arquivos.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#define _GNU_SOURCE
#include <fcntl.h>
#include <stdio.h>
#include <linux/fs.h>

int main(void)
{
    // RENAME_NOREPLACE evita sobrescrever b.txt
    if (renameat2(AT_FDCWD, "a.txt", AT_FDCWD, "b.txt", RENAME_NOREPLACE) == -1)
    {
        perror("renameat2");
        return 1;
    }
}
```
