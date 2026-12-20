---
description: The difference between 'print()' and 'printPlain()'
---

# Printing

You might have noticed that the functions `print()` and `printPlain()` are used for printing the output on the terminal. Here's the difference:

* Use `print()` when you just want to print the output on the terminal
  * All styles are applied as usual in this case
* Use `printPlain()` when you also want to share the output
  * For example: sending it via chat or saving it to a file
  * Styles like text- and background-colors and font styles are not applied in this case

If you need the output as a string instead of printing it, use `toString()` (styled) or `toPlainString()` (unstyled).

{% hint style="info" %}
When the output is not a terminal (for example when it is piped to a file) and the width can't be determined, a width of 80 characters is assumed.
{% endhint %}
