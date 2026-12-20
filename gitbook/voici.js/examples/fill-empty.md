---
description: Fill empty values
---

# Fill Empty

Using the `fillEmpty` option you can provide functions for each row that replace empty values.

```javascript
import { Table } from 'voici.js'

const data = [
  { firstname: 'Homer', lastname: 'Simpson', age: 39 },
  { firstname: 'Marge', lastname: 'Simpson', age: 36 },
  { firstname: 'Bart', lastname: '', age: 10 },
  { firstname: 'Lisa', lastname: 'Simpson', age: 8 },
  { firstname: 'Maggie', lastname: '', age: 1 }
];

const config = {
  body: {
    fillEmpty: {
      lastname: () => 'Simpson'
    }
  }
};

const table = new Table(data, config);
table.printPlain();
```

Output:

```
 firstname    lastname    age  
===============================
  Homer        Simpson     39  
  Marge        Simpson     36  
  Bart         Simpson     10  
  Lisa         Simpson     8   
  Maggie       Simpson     1   
```

{% hint style="info" %}
Columns not listed in `order` appear in their original order.
{% endhint %}
