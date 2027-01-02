# zeckendorf

Calculate the [Zeckendorf representation][] of an integer.

## Example

```javascript
import { zeckendorf } from 'zeckendorf';

zeckendorf(33);
// => 1010101
```

## Installation

```bash
$ npm install zeckendorf
```

## API

```javascript
import { zeckendorf, zeckendorfDigits } from 'zeckendorf';
```

### `zeckendorf(n: number)`

Calculates and returns the Zeckendorf form of _Number_ `n`. The returned
_Number_ represents a table of Fibonacci numbers, so `zeckendorf(11)` returns
`10100`, which represents: `1*8 + 0*5 + 1*3 + 0*2 + 0*1`.

Long representations can lose digits when stored as a JavaScript number.
Use `zeckendorfDigits` when you need the exact digits.

### `zeckendorfDigits(n: number)`

Returns the representation of a non-negative safe integer as a string.

```javascript
zeckendorfDigits(2584); // '10000000000000000'
zeckendorfDigits(2585); // '10000000000000001'
```

   [Zeckendorf representation]: https://en.wikipedia.org/wiki/Zeckendorf's_theorem
