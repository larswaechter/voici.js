# voici.js

A Node.js library for pretty printing your data on the terminal🎨

[![npm version](https://img.shields.io/npm/v/voici.js.svg?style=flat)](https://www.npmjs.com/package/voici.js/)
[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/larswaechter/voici.js/blob/main/LICENSE)
[![Documentation](https://img.shields.io/badge/GitBook-Docu-lightblue)](https://voici.larswaechter.dev/)
![Tests](https://github.com/larswaechter/voici.js/actions/workflows/tests.yaml/badge.svg)
![Linter](https://github.com/larswaechter/voici.js/actions/workflows/linter.yaml/badge.svg)

![](./preview.png)

## 📍 Introduction

voici.js (_speak_: [/vwasi/](https://dictionary.cambridge.org/dictionary/french-english/voici)) is an open source Node.js library written in TypeScript for beautifully displaying datasets in tabular form on the terminal.

- **Styling:** text, column, row and border colors, font styles, striped rows, custom padding and alignment
- **Highlighting & filtering:** highlight cells or rows and filter rows with your own functions
- **Dynamic columns:** derive new columns from existing row data
- **Column sizing:** automatic, fixed, stretched or limited width with text overflow
- **Accumulation:** sum, mean, median, min, max, count and more in a summary row
- **Sorting & slicing:** sort by multiple columns, pick a subset or peek at the first / last rows
- **Export:** get the table as plain text or write it to a file
- **Type system:** column names and callbacks are type-checked against your data

Check out the [GitBook](https://voici.larswaechter.dev/) for all features or create an [issue](https://github.com/larswaechter/voici.js/issues) if you're missing one.

## 💻 Installation

Install via npm:

```bash
npm i --save voici.js
```

## 🔨 Usage

```js
import { Table } from 'voici.js';

const data = [
  { firstname: 'Homer', lastname: 'Simpson', age: 39 },
  { firstname: 'Marge', lastname: 'Simpson', age: 36 },
  { firstname: 'Bart', lastname: 'Simpson', age: 10 },
  { firstname: 'Lisa', lastname: 'Simpson', age: 8 },
  { firstname: 'Maggie', lastname: 'Simpson', age: 1 }
];

const table = new Table(data);
table.print();
```

The console output:

```
  firstname    lastname    age
================================
  Homer        Simpson     39
  Marge        Simpson     36
  Bart         Simpson     10
  Lisa         Simpson     8
  Maggie       Simpson     1
```

The columns are inferred from the dataset's first item. Rows can be objects or arrays.

### Configuration

Pass a config as second argument. All options are optional and fully typed.

```js
const table = new Table(data, {
  sort: { columns: ['age'], directions: ['asc'] },
  header: { displayNames: { firstname: 'First name' }, uppercase: true }
});
```

```
  FIRST NAME    LASTNAME    AGE
=================================
  Maggie        Simpson     1
  Lisa          Simpson     8
  Bart          Simpson     10
  Marge         Simpson     36
  Homer         Simpson     39
```

The top-level config sections are:

| Option           | Description                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------- |
| `align`          | Text alignment: `'LEFT'` (default), `'CENTER'` or `'RIGHT'`                                   |
| `bgColorColumns` | Alternating background colors for the columns                                                 |
| `header`         | Visibility, display names, included / excluded / ordered / dynamic columns, width, text style |
| `body`           | Subset, peek, precision, striping, highlighting, filtering, fill empty cells, accumulation    |
| `border`         | Vertical / horizontal borders, row grouping and color                                         |
| `sort`           | Columns and directions (`'asc'` / `'desc'`) to sort by                                        |
| `padding`        | Padding character and size                                                                    |

See the [`Config` type](https://larswaechter.github.io/voici.js/types/Config.html) for every option.

### Examples

**Dynamic columns**

```js
new Table(data, {
  header: {
    dynamic: { fullname: (row) => `${row.firstname} ${row.lastname}` },
    include: ['fullname', 'age']
  }
}).print();
```

```
  fullname          age
=========================
  Homer Simpson     39
  Marge Simpson     36
  Bart Simpson      10
  Lisa Simpson      8
  Maggie Simpson    1
```

**Accumulation and borders**

```js
import { Table, AccumulationFunction } from 'voici.js';

new Table(data, {
  body: { accumulation: { columns: { age: AccumulationFunction.MEAN } }, precision: 1 },
  border: { vertical: '|' }
}).print();
```

```
|  firstname  |  lastname  |  age   |
=====================================
|  Homer      |  Simpson   |  39    |
|  Marge      |  Simpson   |  36    |
|  Bart       |  Simpson   |  10    |
|  Lisa       |  Simpson   |  8     |
|  Maggie     |  Simpson   |  1     |
-------------------------------------
|             |            |  18.8  |
```

**Peek** at the first and last rows of a large dataset

```js
new Table(data, { body: { peek: 1 } }).print();
```

```
  firstname    lastname    age
================================
  Homer        Simpson     39
    <---------------------->
  Maggie       Simpson     1
```

**Highlight and filter**

```js
new Table(data, {
  body: {
    highlightCell: {
      func: (value, row, col) => col === 'age' && typeof value === 'number' && value < 10
    },
    highlightRow: { func: (row) => row.firstname === 'Homer', bgColor: '#FFBA08' },
    filterRow: (row) => row.firstname !== 'Maggie'
  }
}).print();
```

**Export** the table without any styling

```js
const plain = table.toPlainString(); // plain text, e.g. for logs or files
table.exportFile('./table.txt'); // write plain text to a file
```

You can find many more examples [here](https://voici.larswaechter.dev/examples).

### API

| Method                                  | Description                                                   |
| --------------------------------------- | ------------------------------------------------------------- |
| `print(clear?)`                         | Prints the table to the console, optionally clearing it first |
| `printPlain()`                          | Prints the table without styling                              |
| `toString()`                            | Returns the styled table as string                            |
| `toPlainString()`                       | Returns the table as plain string                             |
| `exportFile(path, mode?)`               | Writes the plain table to a file                              |
| `getDataCell(row, column)`              | Returns the value of a cell                                   |
| `dataset`, `columns`, `shape`, `config` | Current rows, column names, `[rows, columns]` and config      |

## 📚 Documentation

The following documentations are available:

- [GitBook](https://voici.larswaechter.dev/)
- [TypeDoc](https://larswaechter.github.io/voici.js/)

Otherwise check out the [tests](https://github.com/larswaechter/voici.js/blob/main/tests/) for more examples.

## 🧩 Contributing

Any contribution is appreciated! See [CONTRIBUTING.md](https://github.com/larswaechter/voici.js/blob/main/CONTRIBUTING.md)

<a href='https://ko-fi.com/larswaechter' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi3.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>

## 🔑 License

voici.js is released under [MIT](https://github.com/larswaechter/voici.js/blob/main/LICENSE) license.
