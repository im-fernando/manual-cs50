---
title: addmntent
summary: acrescentar uma entrada ao fim de uma tabela
header: mntent.h
section: 3
seeAlso: [setmntent, getmntent, endmntent]
---

# @name

addmntent - acrescentar uma entrada ao fim de uma tabela

# @synopsis

## Arquivo de cabeçalho

```c
#include <mntent.h>
```

## Protótipo

```c
int addmntent(FILE *tabela, const struct mntent *entrada);
```

# @description

Esta função escreve uma `entrada` no fim da `tabela`, que precisa ter sido aberta para acréscimo.

Esta função pertence à família que lê e escreve as tabelas de sistemas de arquivos do Linux, como `/etc/fstab` e `/proc/mounts`. Aparece em ferramentas de administração do sistema.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` em caso de sucesso, ou `1` em caso de erro.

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
