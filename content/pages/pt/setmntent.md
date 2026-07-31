---
title: setmntent
summary: abrir uma tabela de sistemas de arquivos
header: mntent.h
section: 3
seeAlso: [setmntent, getmntent, endmntent]
---

# @name

setmntent - abrir uma tabela de sistemas de arquivos

# @synopsis

## Arquivo de cabeçalho

```c
#include <mntent.h>
```

## Protótipo

```c
FILE *setmntent(string caminho, string modo);
```

# @description

Esta função abre um arquivo de tabela, como `/etc/fstab`, para ser percorrido com [getmntent](man:getmntent). O `modo` segue o de [fopen](man:fopen).

Esta função pertence à família que lê e escreve as tabelas de sistemas de arquivos do Linux, como `/etc/fstab` e `/proc/mounts`. Aparece em ferramentas de administração do sistema.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o arquivo aberto, ou `NULL` em caso de erro.

# @example

```c
#include <mntent.h>
#include <stdio.h>

int main(void)
{
    FILE *tabela = setmntent("/proc/mounts", "r");
    if (tabela == NULL)
    {
        return 1;
    }

    struct mntent *entrada;
    while ((entrada = getmntent(tabela)) != NULL)
    {
        printf("%s em %s\n", entrada->mnt_fsname, entrada->mnt_dir);
    }
    endmntent(tabela);
}
```
