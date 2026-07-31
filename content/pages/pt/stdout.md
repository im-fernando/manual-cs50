---
title: stdout
summary: a saída padrão do programa
header: stdio.h
section: 3
seeAlso: [stdin, stderr, printf, fflush]
---

# @name

stdout - a saída padrão do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
extern FILE *stdout;
```

# @description

Este é um `FILE` sempre aberto, não uma função: é para onde o programa escreve por padrão — a tela, ou o arquivo indicado em um redirecionamento como `./programa > saida.txt`.

[printf](man:printf) escreve aqui. No terminal, a saída sai a cada linha; redirecionada, ela se acumula, e é por isso que às vezes é preciso chamar [fflush](man:fflush).

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>

int main(void)
{
    fprintf(stdout, "ola, mundo\n");
}
```
