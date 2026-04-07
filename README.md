# rolldown-banner-shebang-reproduction

Run: 

```bash
pnpm i
pnpm build:with-banner
pnpm build:no-banner
```

Then you'll see

```bash
#!/usr/bin/env node
//#region cli.js
console.log("hello from cli");
//#endregion

```

in `dist/no-banner.js` and

```bash
#!/usr/bin/env node

```
in `dist/with-banner.js`