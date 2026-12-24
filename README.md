# JavaScript utilities

Small dependency-free JavaScript functions with Node.js tests.

## `clamp(value, min, max)`

Import `clamp` from [`clamp.mjs`](clamp.mjs) to limit a finite number to an inclusive range:

```js
import { clamp } from './clamp.mjs'

clamp(120, 0, 100) // 100
```

All three arguments must be finite numbers. The function throws a `TypeError` for invalid numbers and a `RangeError` when `min` is greater than `max`.

Run the test suite with:

```sh
node --test
```

[MIT license](LICENSE)
