---
title: stdio
summary: visão geral da entrada e saída da biblioteca padrão
header: stdio.h
section: 3
seeAlso: [printf, fopen, fgets, stdin]
---

# @name

stdio - visão geral da entrada e saída da biblioteca padrão

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
#include <stdio.h>
```

# @description

Esta é uma página de apresentação, não uma função: ela reúne as operações de entrada e saída do C.

Tudo aqui gira em torno do tipo `FILE`, uma abstração que serve tanto para arquivos em disco quanto para o terminal. Três já vêm abertos: [stdin](man:stdin), [stdout](man:stdout) e [stderr](man:stderr).

| Para | Use |
| --- | --- |
| escrever na tela | [printf](man:printf), [puts](man:puts), [putchar](man:putchar) |
| ler o que foi digitado | [scanf](man:scanf), [fgets](man:fgets), [getchar](man:getchar) |
| abrir e fechar arquivos | [fopen](man:fopen), [fclose](man:fclose) |
| ler e escrever arquivos | [fprintf](man:fprintf), [fscanf](man:fscanf), [fread](man:fread), [fwrite](man:fwrite) |
| posicionar dentro do arquivo | [fseek](man:fseek), [ftell](man:ftell), [rewind](man:rewind) |
| checar o que aconteceu | [feof](man:feof), [ferror](man:ferror), [perror](man:3/perror) |

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.txt", "w");
    if (arquivo == NULL)
    {
        return 1;
    }
    fprintf(arquivo, "ola\n");
    fclose(arquivo);
}
```
