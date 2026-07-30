---
title: printf
summary: imprimir na tela
header: stdio.h
section: 3
seeAlso: [fprintf, sprintf, scanf, puts, putchar]
---

# @name

::: simples
printf - imprimir na tela
:::
::: completo
printf - escrever texto formatado na saída padrão
:::

# @synopsis

::: simples
## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int printf(string formato, ...);
```

Os `...` representam nenhum, um ou vários argumentos a mais.
:::
::: completo
```c
#include <stdio.h>

int printf(const char *restrict formato, ...);
```

O tipo [const char *](tip:Pense nisso como uma <code>string</code>.) é como a `cs50.h`
enxerga uma `string`.
:::

# @description

Esta função escreve na tela um texto formatado.

Ela espera um "texto de formato", que diz o que imprimir, seguido de nenhum, um ou vários
argumentos. Dentro do texto de formato podem aparecer "códigos de formatação": marcações
que começam com `%` e dizem como cada argumento deve ser impresso.

Por exemplo, se `c` for um `char`, dá para imprimi-lo com `%c`:

```c
printf("%c\n", c);
```

E dá para imprimir esse mesmo valor como um número inteiro, usando `%i`:

```c
printf("%c %i\n", c, c);
```

Também dá para imprimir um texto sem nenhum código de formatação:

```c
printf("ola, mundo\n");
```

Entre os códigos de formatação mais usados no CS50 estão:

| Código | Tipo |
| --- | --- |
| `%c` | `char` |
| `%f` | `float`, `double` |
| `%i` | `int` |
| `%li` | `long` |
| `%lu` | `size_t`, como o retorno de [strlen](man:strlen) |
| `%p` | um endereço de memória (ponteiro) |
| `%s` | `string` |
| `%%` | um `%` literal |

Também é possível controlar o formato do que é impresso. Por exemplo, `%.2f` imprime um
número real com exatamente duas casas decimais, e `%10i` alinha um inteiro à direita em
uma coluna de dez caracteres.

O `\n` que costuma aparecer no final é o que move o cursor para a linha seguinte. Sem ele,
a próxima impressão continua na mesma linha.

::: completo
A conversão só acontece na hora da impressão: o argumento em si não é alterado. Se o
código de formatação não combinar com o tipo do argumento, o resultado é imprevisível —
por exemplo, imprimir um `double` com `%i`.
:::

# @return-value

Devolve quantos caracteres foram impressos, sem contar o `\0` do final, ou um valor
negativo em caso de erro. Na prática, esse retorno raramente é usado.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string nome = get_string("Qual e o seu nome? ");
    printf("Ola, %s\n", nome);
}
```

# @caveats

Nunca passe um texto vindo de quem usa o programa direto como formato, assim:

```c
printf(texto);
```

Se esse texto contiver um `%`, a função vai procurar um argumento que não existe. Escreva
sempre o formato você mesmo:

```c
printf("%s", texto);
```
