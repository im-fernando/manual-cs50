---
title: getmntent
summary: ler a próxima entrada de uma tabela de sistemas de arquivos
header: mntent.h
section: 3
seeAlso: [setmntent, getmntent, endmntent]
---

# @name

getmntent - ler a próxima entrada de uma tabela de sistemas de arquivos

# @synopsis

## Arquivo de cabeçalho

```c
#include <mntent.h>
```

## Protótipo

```c
struct mntent *getmntent(FILE *tabela);
```

# @description

Esta função devolve a próxima linha da `tabela` já separada em campos: dispositivo, ponto de montagem, tipo e opções. A memória é reaproveitada a cada chamada.

Esta função pertence à família que lê e escreve as tabelas de sistemas de arquivos do Linux, como `/etc/fstab` e `/proc/mounts`. Aparece em ferramentas de administração do sistema.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a entrada lida, ou `NULL` quando a tabela acaba.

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
