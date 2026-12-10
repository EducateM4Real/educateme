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

SPECS3.append(dict(file='frontend-projects.html',anchor='react',chname='Frontend frameworks',tab='Frontend Project Structure',
 title='Deep dive: how React, Angular and TypeScript projects are organised',
 lede='What every file in a new project is for, which tool reads each config file, and how the pieces connect when you run the dev server or build for production. Covers a Vite + React project, an Angular CLI workspace, the tsconfig files both depend on, and how to organise src/ as the app grows.',
 diagrams=[
  ('fpreact', 'A React project (Vite)', 'From npm run dev to the first render, and from npm run build to the files you deploy.',
   'npm run dev starts the Vite dev server; the browser loads index.html, whose script tag points to src/main.tsx, which Vite compiles on request; main.tsx renders App.tsx; npm run build runs tsc -b to type-check, then vite build to produce dist/.'),
  ('fpng', 'An Angular project (CLI)', 'angular.json tells the CLI how to build; main.ts bootstraps the root component with the providers in app.config.ts; routes load features.',
   'ng serve reads angular.json, which configures the @angular/build builder with entry src/main.ts; main.ts calls bootstrapApplication with the App component and app.config.ts; app.config.ts provides the router from app.routes.ts, which lazy-loads feature components into the App component’s router outlet.'),
  ('fpts', 'What tsconfig.json controls', 'Both frameworks are TypeScript projects underneath. tsconfig decides which files are checked and how; the bundler or the compiler produces the JavaScript.',
   'tsconfig.json tells tsc or tsgo which files and rules to use; source files are checked and errors fail the build; for apps a bundler strips types, for libraries the compiler emits JavaScript and declaration files; project references split configs by environment.'),
  ('fpfeat', 'Organising src/ as the app grows', 'Folders by file type work for small apps. Larger apps group by feature, with a deliberate shared area and rules about who may import what.',
   'A small app groups files by type, but one cart change then touches five folders; a growing app groups by feature, with everything for the cart in one folder and reused pieces in shared/; import rules enforce that features only import shared code; large apps become monorepos.')],
 ref=box('React + Vite project (npm create vite@latest my-app -- --template react-ts)', code('''
my-app/
├── index.html            entry point: <div id="root"> + <script src="/src/main.tsx">
├── package.json          dependencies and scripts (dev, build, lint, preview)
├── package-lock.json     exact installed versions; commit it
├── vite.config.ts        Vite: plugins (react), dev server, proxy, aliases
├── tsconfig.json         root: just references the two below
├── tsconfig.app.json     rules for src/ (DOM + vite/client types, JSX)
├── tsconfig.node.json    rules for vite.config.ts (Node types)
├── eslint.config.js      lint rules (typescript-eslint, react-hooks)
├── public/               copied as-is to the site root (favicon, robots.txt)
├── src/
│   ├── main.tsx          mounts <App /> into #root
│   ├── App.tsx           root component
│   ├── App.css, index.css
│   └── assets/           images imported from code (get hashed names)
└── node_modules/         installed packages; never commit''')+'<p>Add as the app grows: <code>.env</code> files (only <code>VITE_</code>-prefixed variables reach the browser), a test setup (Vitest + Testing Library), Prettier, and a router (React Router or TanStack Router). Full-stack React frameworks such as Next.js use their own structure, where folders under <code>app/</code> become routes.</p>', wide=True)
  + box('Angular CLI workspace (ng new my-app)', code('''
my-app/
├── angular.json          CLI config: build, serve, test targets per project
├── package.json          dependencies and scripts (ng serve, ng build, ng test)
├── tsconfig.json         shared compiler + Angular compiler options
├── tsconfig.app.json     extends it for the app (entry: src/main.ts)
├── tsconfig.spec.json    extends it for unit tests (Vitest types)
├── .editorconfig         editor formatting basics
├── public/               static files copied as-is (favicon)
└── src/
    ├── index.html        host page with <app-root>
    ├── main.ts           bootstrapApplication(App, appConfig)
    ├── styles.css        global styles
    └── app/
        ├── app.ts        root component class (standalone)
        ├── app.html      its template (contains <router-outlet>)
        ├── app.css       its styles, scoped to the component
        ├── app.spec.ts   its unit test
        ├── app.config.ts application providers: router, HttpClient, …
        └── app.routes.ts route table: path → component''')+'<p><code>ng generate component cart/cart-page</code> adds a folder with the four component files. <code>ng new my-ws --no-create-application</code> creates an empty multi-project workspace; apps and libraries then go under <code>projects/</code>.</p>', wide=True)
  + box('Config files: who reads them', tbl(['File', 'Read by', 'You change it to…'], [
   ['<code>package.json</code>', 'npm, every tool', 'add dependencies, scripts, engines'],
   ['<code>package-lock.json</code>', 'npm ci', 'never by hand; commit it for reproducible installs'],
   ['<code>vite.config.ts</code>', 'Vite (React projects)', 'add plugins, a dev proxy to your API, path aliases'],
   ['<code>angular.json</code>', 'Angular CLI', 'add global styles or assets, set budgets, file replacements, configurations'],
   ['<code>tsconfig*.json</code>', 'tsc / tsgo, editor, bundlers', 'change strictness, paths, types for an environment'],
   ['<code>eslint.config.js</code>', 'ESLint', 'add or relax lint rules'],
   ['<code>.env*</code>', 'Vite (React)', 'set build-time values; never secrets (they end up in the browser)'],
   ['<code>.gitignore</code>', 'Git', 'exclude node_modules, dist, local env files']]), wide=True)
  + box('tsconfig.app.json (React + Vite)', code('''
{
  "compilerOptions": {
    "target": "es2022",
    "lib": ["es2022", "dom", "dom.iterable"],
    "module": "esnext",
    "moduleResolution": "bundler",   // resolve imports the way Vite does
    "jsx": "react-jsx",              // automatic JSX runtime: no "import React"
    "types": ["vite/client"],        // import.meta.env, asset imports
    "noEmit": true,                  // Vite emits; tsc only checks
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "verbatimModuleSyntax": true
  },
  "include": ["src"]
}'''))
  + box('Key options to know', tbl(['Option', 'What it does'], [
   ['<code>strict</code>', 'All strict checks, including null checks; the default from TypeScript 6 onwards'],
   ['<code>target</code> / <code>lib</code>', 'JavaScript version to output; built-in APIs available (add <code>dom</code> for browsers)'],
   ['<code>module</code> / <code>moduleResolution</code>', '<code>esnext</code> + <code>bundler</code> for apps; <code>nodenext</code> for Node and libraries'],
   ['<code>types</code>', 'Which global type packages load; TypeScript 7 defaults to none, so list them'],
   ['<code>paths</code>', 'Import aliases such as <code>@/*</code>; the bundler must be told too'],
   ['<code>noEmit</code>', 'Check only, when a bundler produces the JavaScript'],
   ['<code>references</code> / <code>composite</code>', 'Split a repo into sub-projects built with <code>tsc -b</code>']]))
  + box('Everyday commands', tbl(['Task', 'React + Vite', 'Angular CLI'], [
   ['Create', '<code>npm create vite@latest</code>', '<code>ng new my-app</code>'],
   ['Dev server', '<code>npm run dev</code> (port 5173)', '<code>ng serve</code> (port 4200)'],
   ['Production build', '<code>npm run build</code> → <code>dist/</code>', '<code>ng build</code> → <code>dist/my-app/browser</code>'],
   ['Preview the build', '<code>npm run preview</code>', 'serve <code>dist/</code> with any static server'],
   ['Unit tests', '<code>npx vitest</code> (add it)', '<code>ng test</code> (Vitest)'],
   ['Lint', '<code>npm run lint</code>', '<code>ng lint</code> (after <code>ng add angular-eslint</code>)'],
   ['Add code', 'create files by hand', '<code>ng generate component|service|guard …</code>'],
   ['Type-check only', '<code>npx tsc -b</code>', 'part of <code>ng build</code>']]), wide=True)
  + box('A TypeScript library or Node project', code('''
my-lib/
├── package.json     "type": "module", "exports": { ".": { "types": "./dist/index.d.ts",
│                                                   "default": "./dist/index.js" } }
├── tsconfig.json    module/moduleResolution "nodenext", outDir "dist",
│                    rootDir "src", declaration true, types ["node"]
├── src/index.ts     the public API
└── dist/            generated .js + .d.ts; publish this, don't commit it''')+'<p>With no bundler, the compiler emits the JavaScript. <code>tsc -p .</code> (or <code>tsgo -p .</code>) builds; <code>tsc --noEmit</code> only checks.</p>')
  + box('Structure checklist', ul([
   'Commit the lockfile; never commit <code>node_modules</code> or <code>dist</code>.',
   'Keep build-time config in config files and runtime settings in environment variables or a config endpoint.',
   'Group by feature once the app has more than a handful of screens.',
   'Put tests next to the code they test (<code>cart.spec.ts</code> beside <code>cart.ts</code>).',
   'One path alias (<code>@/</code>) for <code>src/</code>; avoid long <code>../../..</code> chains.',
   'Run type-check, lint and tests in CI on every pull request.'])),
 sources=[('Vite: Getting started', 'https://vite.dev/guide/'),
  ('Angular: Workspace and project file structure', 'https://angular.dev/reference/configs/file-structure'),
  ('Angular: Workspace configuration (angular.json)', 'https://angular.dev/reference/configs/workspace-config'),
  ('TypeScript: tsconfig reference', 'https://www.typescriptlang.org/tsconfig/'),
  ('Microsoft: Announcing TypeScript 7.0 Beta', 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-0-beta/'),
  ('Angular style guide', 'https://angular.dev/style-guide')]))
