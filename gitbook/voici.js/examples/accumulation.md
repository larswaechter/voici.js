---
description: Accumulate the values of a column.
---

# Accumulation

{% hint style="info" %}
Check out the [accumulation tests](../../../tests/body/accumulation) for more examples.
{% endhint %}

Accumulation allows you to calculate a value based on all the cells inside a given column. Therefore, you can pick one of the predefined [accumulation functions](../reference/api-reference/accumulationfunction.md). For example:

* SUM
* MEAN
* MEDIAN
* MIN / MAX / RANGE
* COUNT
* VAR / STD
* ...

{% hint style="warning" %}
The values `null` and `undefined` are excluded from accumulation. If a column has no values left, its accumulated cell stays empty.
{% endhint %}

Using the `accumulation` options you can provide the accumulated `columns`, a `bgColor` and a line `separator`. Inside `columns` provide an object that maps each column you'd like to accumulate to the `AccumulationFunction` to apply.

{% hint style="info" %}
The accumulated row is not passed to `filterRow`, `highlightRow` or `fillEmpty`, and it is not striped.
{% endhint %}

```javascript
import { Table, AccumulationFunction } from 'voici.js'

const data = [
  { firstname: 'Homer', lastname: 'Simpson', age: 39 },
  { firstname: 'Marge', lastname: 'Simpson', age: 36 },
  { firstname: 'Bart', lastname: 'Simpson', age: 10 },
  { firstname: 'Lisa', lastname: 'Simpson', age: 8 },
  { firstname: 'Maggie', lastname: 'Simpson', age: 1 }
];

const config = {
  body: {
    accumulation: {
      separator: '-',
      columns: {
        age: AccumulationFunction.MEAN
      }
    }
  }
};

const table = new Table(data, config);
table.printPlain();
```

The accumulated output:

```
  firstname    lastname    age     
===================================
  Homer        Simpson     39      
  Marge        Simpson     36      
  Bart         Simpson     10      
  Lisa         Simpson     8       
  Maggie       Simpson     1       
-----------------------------------
                           18.800  
```

{% hint style="info" %}
You can also use accumulated values for [dynamic columns](columns/dynamic-columns.md).
{% endhint %}
