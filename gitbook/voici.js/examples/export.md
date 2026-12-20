---
description: Export rendered tables.
---

# Export

You can export your rendered table as `.txt` file. Use the `.exportFile()` function to export the table as `.txt`. You can also choose any other file extension, but the content remains the same.

```javascript
import { Table } from 'voici.js'

const data = [
  { firstname: 'Homer', lastname: 'Simpson', age: 39 },
  { firstname: 'Marge', lastname: 'Simpson', age: 36 },
  { firstname: 'Bart', lastname: 'Simpson', age: 10 },
  { firstname: 'Lisa', lastname: 'Simpson', age: 8 },
  { firstname: 'Maggie', lastname: 'Simpson', age: 1 }
];

const table = new Table(data);
table.exportFile('export.txt');
```

By default an existing file is overwritten. Pass a [file system flag](https://nodejs.org/api/fs.html#file-system-flags) as second argument to change that, for example `table.exportFile('export.txt', 'a')` to append.

If you just need the text, use `toPlainString()` instead. It returns the table without any styling and leaves the table itself untouched, so you can keep calling `print()` afterwards:

```javascript
const plain = table.toPlainString();
```

{% code title="export.txt" %}
```
  firstname    lastname    age  
================================
  Homer        Simpson     39   
  Marge        Simpson     36   
  Bart         Simpson     10   
  Lisa         Simpson     8    
  Maggie       Simpson     1    
```
{% endcode %}
