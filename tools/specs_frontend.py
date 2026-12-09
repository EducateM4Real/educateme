from specs_auth import tbl, code, box, ul
SPECS3=[]
SPECS3.append(dict(file='frontend-lifecycle.html',anchor='react',chname='Frontend frameworks',tab='React and Angular Rendering',
 title='Deep dive: how React and Angular render',
 lede='Why React uses a virtual DOM and how Angular manages without one, when each lifecycle hook runs, in what order across parent and child components, and how each framework gets from a change to pixels on screen. Run the logging examples at the bottom to see the order for yourself.',
 diagrams=[('vdom','The virtual DOM','React never edits the page directly while rendering. It builds a cheap description of the UI, compares it with the last one, and applies only the difference.','A state change makes React build a new virtual tree, compare it with the previous tree, and patch one text node in the real DOM; keys let it insert a single list row; Angular instead updates bindings directly without a virtual tree.'),
  ('reactlife','React: the render and effect order','React renders top-down, then commits the DOM in one go, then runs effects bottom-up: first the synchronous layout effects, then, after the browser paints, the regular ones.','An App, CartList and CartItem tree renders parent first, commits the DOM, runs layout effects child first before paint and regular effects child first after paint; an update re-renders only from the state owner down, and unmount runs cleanups parent first.'),
  ('nglife','Angular: the lifecycle hook order','Angular runs a fixed sequence of hooks on every component. The “before” hooks go parent first; a parent’s view hooks wait until all its children have finished.','A CartPage component goes through create, ngOnChanges, ngOnInit, ngDoCheck and AfterContent hooks, then its child components run their full sequence, then CartPage’s AfterView hooks run, then afterNextRender, and later ngOnDestroy.')],
 ref=box('Virtual DOM versus compiled updates',tbl(['','React','Angular'],[
   ['What runs on a change','Components re-run and return a new virtual tree','Compiled update code for the affected views'],
   ['How changes are found','Diff the new tree against the previous one','Compare each binding with its previous value'],
   ['What decides the scope','The component whose state changed, and its children','Signals, events and inputs mark views dirty (OnPush)'],
   ['Skipping work','React.memo, useMemo, React Compiler','OnPush, signals, @defer for lazy parts'],
   ['Lists','key prop','track expression in @for']]),wide=True)
  +box('React: hooks, their class equivalents, and when they run',tbl(['Hook','Class component equivalent','Runs'],[
   ['Component function body','<code>render()</code>','Every render, parents before children; must be pure'],
   ['<code>useState</code> / <code>useReducer</code>','<code>this.state</code> / <code>setState</code>','Initial value on first render only; setter schedules a re-render'],
   ['<code>useLayoutEffect</code>','<code>componentDidMount</code>, <code>componentDidUpdate</code>','After DOM changes, before paint; children before parents'],
   ['<code>useEffect</code>','(no exact equivalent)','After paint; children before parents; skipped if dependencies are unchanged'],
   ['Effect cleanup function','<code>componentWillUnmount</code>','Before the effect re-runs, and on unmount (parent first)'],
   ['<code>useMemo</code> / <code>React.memo</code>','<code>shouldComponentUpdate</code>','Lets unchanged values or children skip work; React Compiler adds this automatically'],
   ['<code>useInsertionEffect</code>','(none)','Before layout effects; only for CSS-in-JS libraries']]),wide=True)
  +box('React: order with a parent and a child',tbl(['Event','Order'],[
   ['Mount: render','Parent → Child'],['Mount: layout effects','Child → Parent'],['Mount: effects','Child → Parent'],
   ['Update of the parent’s state','Parent re-renders → Child re-renders (unless memoized) → cleanups and effects whose dependencies changed, Child → Parent'],
   ['Update of the child’s state','Child only; the parent does not re-render'],['Unmount: cleanups','Parent → Child']]))
  +box('Angular: lifecycle hooks',tbl(['Hook','When','Typical use'],[
   ['constructor / <code>inject()</code>','Component created; inputs not set yet','Get dependencies only'],
   ['<code>ngOnChanges</code>','Before ngOnInit, then whenever a bound input changes','React to specific input changes'],
   ['<code>ngOnInit</code>','Once, after the first ngOnChanges','Start loading data'],
   ['<code>ngDoCheck</code>','Every change detection run','Custom change checks (rare)'],
   ['<code>ngAfterContentInit</code> / <code>Checked</code>','After projected content is checked','Read <code>contentChild()</code> queries'],
   ['<code>ngAfterViewInit</code> / <code>Checked</code>','After its view and all child views','Read <code>viewChild()</code> queries'],
   ['<code>afterNextRender</code> / <code>afterEveryRender</code>','After the whole app rendered, browser only','Measure the DOM, start third-party libraries'],
   ['<code>ngOnDestroy</code> / <code>DestroyRef</code>','Just before the component is removed','Unsubscribe, clear timers']]))
  +box('React: see the order yourself',code('''
import { useEffect, useLayoutEffect } from "react";

function Child() {
  console.log("render Child");
  useLayoutEffect(() => { console.log("layout Child"); return () => console.log("layout cleanup Child"); }, []);
  useEffect(() => { console.log("effect Child"); return () => console.log("cleanup Child"); }, []);
  return <p>child</p>;
}

export default function Parent() {
  console.log("render Parent");
  useLayoutEffect(() => { console.log("layout Parent"); return () => console.log("layout cleanup Parent"); }, []);
  useEffect(() => { console.log("effect Parent"); return () => console.log("cleanup Parent"); }, []);
  return <Child />;
}

// Console on mount (production build):
// render Parent
// render Child
// layout Child
// layout Parent
// effect Child
// effect Parent''')+'<p>In development, StrictMode renders twice and runs each effect, its cleanup, and the effect again, to expose missing cleanups.</p>')
  +box('Angular: see the order yourself',code('''
@Component({ selector: "cart-item", template: "<p>item</p>" })
export class CartItem implements OnInit, AfterViewInit, OnDestroy {
  qty = input(1);
  ngOnInit()        { console.log("Child  ngOnInit"); }
  ngAfterViewInit() { console.log("Child  ngAfterViewInit"); }
  ngOnDestroy()     { console.log("Child  ngOnDestroy"); }
}

@Component({ selector: "cart-page", imports: [CartItem], template: "<cart-item [qty]='2' />" })
export class CartPage implements OnInit, AfterViewInit {
  constructor() { afterNextRender(() => console.log("afterNextRender")); }
  ngOnInit()        { console.log("Parent ngOnInit"); }
  ngAfterViewInit() { console.log("Parent ngAfterViewInit"); }
}

// Full order for the parent and child:
// Parent ngOnChanges (if it has bound inputs) → ngOnInit → ngDoCheck
//        → ngAfterContentInit → ngAfterContentChecked
// Child  ngOnChanges → ngOnInit → ngDoCheck → ngAfterContentInit
//        → ngAfterContentChecked → ngAfterViewInit → ngAfterViewChecked
// Parent ngAfterViewInit → ngAfterViewChecked
// afterNextRender'''),wide=True),
 sources=[('React docs: useEffect','https://react.dev/reference/react/useEffect'),('React docs: useLayoutEffect','https://react.dev/reference/react/useLayoutEffect'),('React docs: Render and commit','https://react.dev/learn/render-and-commit'),('Angular docs: Component lifecycle','https://angular.dev/guide/components/lifecycle')]))

SPECS3.append(dict(file='typescript-deep.html',anchor='typescript',chname='Frontend frameworks',tab='TypeScript Deep Dive',
 title='Deep dive: TypeScript narrowing and boundaries',
 lede='How the checker works out a different type for the same variable line by line, and where its guarantees stop: at the edge of your program, where outside data has to be checked at runtime.',
 diagrams=[('tsnarrow','Inference and narrowing','You rarely write casts in good TypeScript, because the checker follows your if statements, returns and switches and narrows types as it goes.','A parameter typed string or number or null is narrowed to string or number after an early return, to string inside a typeof check, to number in the else branch, and to never in the default branch of an exhaustive switch.'),
  ('tsboundary','Types at the boundaries','Types are erased before the code runs, so they cannot check data that arrives from outside. That job belongs to a runtime schema at the boundary.','JSON from an API arrives typed as any; asserting it as Cart leads to a runtime crash, while treating it as unknown and validating it with a Zod schema yields either typed data or a clear rejection.')],
 ref=box('Ways to narrow a type',tbl(['Technique','Example','Narrows to'],[
   ['typeof','<code>typeof x === "string"</code>','string, number, boolean, function, …'],
   ['instanceof','<code>err instanceof HttpError</code>','That class'],
   ['in','<code>"radius" in shape</code>','Members that have that property'],
   ['Equality / truthiness','<code>x === null</code>, <code>if (user)</code>','Removes null, undefined or a literal'],
   ['Discriminant field','<code>switch (shape.kind)</code>','The union member with that literal'],
   ['Type predicate','<code>function isCart(x: unknown): x is Cart</code>','Whatever your function checks'],
   ['Assertion function','<code>function assert(c: unknown): asserts c</code>','Everything after the call'],
   ['<code>satisfies</code>','<code>const cfg = {…} satisfies Config</code>','Checks against a type but keeps the precise inferred type']]),wide=True)
  +box('any, unknown and never',tbl(['Type','Means','Use it for'],[
   ['<code>any</code>','Turn type checking off','Almost never; a temporary escape hatch'],
   ['<code>unknown</code>','Could be anything; check before use','Data from outside: JSON, catch errors, messages'],
   ['<code>never</code>','Cannot happen','Exhaustiveness checks, functions that always throw']]))
  +box('Compiler settings worth turning on',ul(['<code>"strict": true</code>: null checks, no implicit any, strict function types.','<code>"noUncheckedIndexedAccess": true</code>: <code>arr[i]</code> may be undefined.','<code>"exactOptionalPropertyTypes": true</code>: optional is not the same as explicitly undefined.','<code>"noImplicitOverride": true</code> and <code>"noFallthroughCasesInSwitch": true</code>.','In CI, run <code>tsc --noEmit</code>, because bundlers strip types without checking them.']))
  +box('Narrowing and exhaustiveness',code('''
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;   // shape is the circle type here
    case "square":
      return shape.side ** 2;               // and the square type here
    default: {
      const unreachable: never = shape;     // add a "triangle" and this line fails to compile
      throw new Error(`Unknown shape: ${JSON.stringify(unreachable)}`);
    }
  }
}

function label(x: string | number | null): string {
  if (x === null) return "none";            // x: string | number afterwards
  if (typeof x === "string") return x.toUpperCase();
  return x.toFixed(2);                      // x: number
}'''))
  +box('Validating at the boundary with Zod',code('''
import { z } from "zod";

const CartSchema = z.object({
  id: z.string(),
  items: z.array(z.object({ sku: z.string(), qty: z.number().int().positive() })),
  total: z.number(),
});
type Cart = z.infer<typeof CartSchema>;     // the type comes from the schema

async function loadCart(id: string): Promise<Cart> {
  const res = await fetch(`/api/cart/${id}`);
  const data: unknown = await res.json();   // unknown, not any
  const parsed = CartSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Bad cart from API: ${parsed.error.message}`);
  }
  return parsed.data;                       // a checked, typed Cart
}'''),wide=True),
 sources=[('TypeScript Handbook: Narrowing','https://www.typescriptlang.org/docs/handbook/2/narrowing.html'),('TypeScript: tsconfig reference','https://www.typescriptlang.org/tsconfig/'),('Zod documentation','https://zod.dev/'),('Announcing TypeScript 7.0','https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/')]))
