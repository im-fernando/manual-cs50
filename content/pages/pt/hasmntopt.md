---
title: hasmntopt
summary: procurar uma opção em uma entrada da tabela
header: mntent.h
section: 3
seeAlso: [setmntent, getmntent, endmntent]
---

# @name

hasmntopt - procurar uma opção em uma entrada da tabela

# @synopsis

## Arquivo de cabeçalho

```c
#include <mntent.h>
```

## Protótipo

```c
string hasmntopt(const struct mntent *entrada, string opcao);
```

# @description

Esta função procura uma `opcao` — como `ro` ou `noexec` — entre as opções de montagem de uma `entrada`.

Esta função pertence à família que lê e escreve as tabelas de sistemas de arquivos do Linux, como `/etc/fstab` e `/proc/mounts`. Aparece em ferramentas de administração do sistema.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a opção encontrada, ou `NULL` se ela não estiver presente.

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
