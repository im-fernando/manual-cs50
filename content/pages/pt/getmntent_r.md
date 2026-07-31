---
title: getmntent_r
summary: ler a próxima entrada em uma área sua
header: mntent.h
section: 3
seeAlso: [setmntent, getmntent, endmntent]
---

# @name

getmntent_r - ler a próxima entrada em uma área sua

# @synopsis

## Arquivo de cabeçalho

```c
#include <mntent.h>
```

## Protótipo

```c
struct mntent *getmntent_r(FILE *tabela, struct mntent *destino,
                           string buffer, int tamanho);
```

# @description

Esta função faz o mesmo que [getmntent](man:getmntent), mas escreve em áreas que você fornece, em vez de memória interna — o que a torna segura em programas com várias linhas de execução.

Esta função pertence à família que lê e escreve as tabelas de sistemas de arquivos do Linux, como `/etc/fstab` e `/proc/mounts`. Aparece em ferramentas de administração do sistema.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `destino`, ou `NULL` quando a tabela acaba.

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
