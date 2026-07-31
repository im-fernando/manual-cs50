---
title: fseek
summary: mudar a posição de leitura ou escrita em um arquivo
header: stdio.h
section: 3
seeAlso: [ftell, rewind, fread, fwrite]
---

# @name

fseek - mudar a posição de leitura ou escrita em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fseek(FILE *arquivo, long deslocamento, int origem);
```

# @description

Esta função move o "cursor" do arquivo para outra posição, o que permite ler ou escrever fora da ordem — essencial ao mexer em arquivos binários, como imagens.

A posição é calculada somando `deslocamento` a uma destas origens:

| Origem | Ponto de partida |
| --- | --- |
| `SEEK_SET` | começo do arquivo |
| `SEEK_CUR` | posição atual |
| `SEEK_END` | fim do arquivo |

O `deslocamento` pode ser negativo, para voltar.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("imagem.bmp", "rb");
    if (arquivo == NULL)
    {
        return 1;
    }

    // Pula o cabeçalho de 54 bytes de um BMP
    fseek(arquivo, 54, SEEK_SET);
    fclose(arquivo);
}
```
