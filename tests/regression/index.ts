import 'mocha';
import assert from 'assert';

import * as voici from '../../dist/index';

const data = [
  { id: 1, name: 'abcdefghij', n: 3 },
  { id: 2, name: 'b', n: 1 },
  { id: 3, name: 'c', n: 2 },
  { id: 4, name: 'd', n: 5 }
];

describe('Regression', () => {
  it('Subset is applied once when sorting', () => {
    const table = new voici.Table(data, {
      body: { subset: [1, 3] },
      sort: { columns: ['n'], directions: ['asc'] }
    });
    const out = table.toPlainString();
    assert.strictEqual(table.dataset.length, 2);
    assert.ok(out.includes('c') && out.includes('b'));
  });

  it('toString is unaffected by a prior toPlainString', () => {
    const table = new voici.Table(data);
    const before = table.toString();
    table.toPlainString();
    assert.strictEqual(table.toString(), before);
  });

  it('Accumulation row ignores filterRow, striped and horizontal border', () => {
    const calls: number[] = [];
    const table = new voici.Table(data, {
      body: {
        accumulation: { columns: { n: voici.AccumulationFunction.SUM } },
        filterRow: (_row, i) => {
          calls.push(i);
          return true;
        },
        striped: true
      },
      border: { horizontal: '-', groupSize: 1 }
    });
    const out = table.toPlainString();
    assert.ok(!calls.includes(-1));
    assert.ok(out.trimEnd().endsWith('11') || /11\s*$/.test(out.split('\n').pop() ?? ''));
  });

  it('Overflow of body row 0 is not styled as header', () => {
    const table = new voici.Table(data, {
      body: {},
      header: { width: 4, bold: true }
    });
    const out = table.toString();
    // Header is bold (ANSI 1m) only once per header line, not on body row 0's overflow lines
    const lines = out.split('\n');
    const bodyOverflow = lines.filter((l) => l.includes('efgh') || l.includes('ij'));
    assert.ok(bodyOverflow.length > 0);
    for (const l of bodyOverflow) assert.ok(!l.includes('\u001b[1m'));
  });
});

describe('Regression: helpers and accumulation', () => {
  const rows = [
    { d: new Date(2020, 0, 1), n: null as number | null },
    { d: new Date(2021, 0, 1), n: 4 }
  ];

  it('Date is not treated as empty', () => {
    const table = new voici.Table(rows, { body: { fillEmpty: { d: () => new Date(1999, 5, 5) } } });
    assert.ok(!table.toPlainString().includes('1999'));
  });

  it('Median ignores nil values', () => {
    const table = new voici.Table([{ n: null }, { n: 1 }, { n: 3 }] as { n: number | null }[], {
      body: { accumulation: { columns: { n: voici.AccumulationFunction.MEDIAN } } }
    });
    assert.ok(table.toPlainString().trimEnd().split('\n').pop()?.includes('2'));
  });

  it('Max/min/range/means of only-nil columns are empty, not Infinity', () => {
    for (const f of ['MAX', 'MIN', 'RANGE', 'GEO_MEAN', 'HARM_MEAN', 'MEDIAN'] as const) {
      const table = new voici.Table([{ n: null }, { n: null }] as { n: number | null }[], {
        body: { accumulation: { columns: { n: voici.AccumulationFunction[f] } } }
      });
      assert.ok(!/Infinity|NaN/.test(table.toPlainString()), f);
    }
  });
});

describe('Regression: dependency-free helpers', () => {
  it('toPlainString does not mutate the table config', () => {
    const table = new voici.Table(data, {
      header: { bgColor: '#ff0000' },
      bgColorColumns: ['#00ff00']
    });
    table.toPlainString();
    assert.strictEqual(table.config.header.bgColor, '#ff0000');
    assert.deepStrictEqual(table.config.bgColorColumns, ['#00ff00']);
  });

  it('Sorts stably, multi-column, with nil values last (asc) / first (desc)', () => {
    const rows = [
      { a: 2, b: 'x' },
      { a: null, b: 'y' },
      { a: 1, b: 'z' },
      { a: 2, b: 'a' },
      { a: undefined, b: 'u' }
    ];
    const asc = new voici.Table(rows, {
      sort: { columns: ['a', 'b'], directions: ['asc', 'asc'] }
    });
    assert.deepStrictEqual(
      asc.dataset.map((r) => r.b),
      ['z', 'a', 'x', 'y', 'u']
    );

    const desc = new voici.Table(rows, { sort: { columns: ['a'], directions: ['desc'] } });
    assert.deepStrictEqual(
      desc.dataset.map((r) => r.b),
      ['u', 'y', 'x', 'a', 'z']
    );
  });
});
