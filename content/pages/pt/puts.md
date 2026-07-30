---
title: puts
summary: escrever uma `string` na tela
header: stdio.h
section: 3
seeAlso: [printf, putchar]
---

# @name

puts - escrever uma `string` na tela

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int puts(string s);
```

# @description

Esta função escreve `s` na saída padrão e acrescenta uma quebra de linha no final. Use-a quando quiser apenas imprimir um texto pronto, sem formatação.

Quando o texto contém `%`, esta função é mais segura que [printf](man:printf), porque não interpreta códigos de formatação.

# @return-value

Devolve um número não negativo em caso de sucesso, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    puts("ola, mundo");
}
```
