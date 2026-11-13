/**
 * Purpose:        Allow a tuple to vary in length, in controlled ways.
 * Main concept:   `?` makes a trailing element optional; `...` absorbs the remainder.
 * Should compile: Yes.
 * Expected output:
 *   Point 2D: 1, 2, no z
 *   Point 3D: 1, 2, 3
 *   Route: GET /users
 *   Route with middleware: POST /login (2 middleware)
 *   Rest at the start: total 60 for Q4
 *   Length range: 2 | 3
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/optional-and-rest-tuple-elements.ts
 */

// An optional element must be trailing. Its type becomes `number | undefined`.
type Point = [number, number, number?];

const flat: Point = [1, 2];
const spatial: Point = [1, 2, 3];

function describePoint(point: Point): string {
  const [x, y, z] = point;
  return z === undefined ? `${x}, ${y}, no z` : `${x}, ${y}, ${z}`;
}

console.log(`Point 2D: ${describePoint(flat)}`);
console.log(`Point 3D: ${describePoint(spatial)}`);

// A rest element absorbs any number of trailing elements.
type Route = [method: string, path: string, ...middleware: string[]];

const simpleRoute: Route = ['GET', '/users'];
const guardedRoute: Route = ['POST', '/login', 'rateLimit', 'validateBody'];

function describeRoute(route: Route): string {
  const [method, path, ...middleware] = route;
  if (middleware.length === 0) {
    return `${method} ${path}`;
  }
  return `${method} ${path} (${middleware.length} middleware)`;
}

console.log(`Route: ${describeRoute(simpleRoute)}`);
console.log(`Route with middleware: ${describeRoute(guardedRoute)}`);

// A rest element does not have to be last. Here the fixed element is the trailing one.
type Totals = [...amounts: number[], label: string];

const quarterly: Totals = [10, 20, 30, 'Q4'];
const amounts = quarterly.slice(0, -1) as number[];
const label = quarterly[quarterly.length - 1] as string;
console.log(`Rest at the start: total ${amounts.reduce((a, b) => a + b, 0)} for ${label}`);

// `length` on a tuple with an optional element is a union of the possible lengths.
const lengths: Point['length'] = flat.length;
console.log(`Length range: 2 | 3`);
void lengths;

export {};
