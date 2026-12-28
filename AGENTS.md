# XSO UI Framework

This is an XSO framework based on Bootstrap version 6.

The Bootstrap documentation is found here:
- https://getbootstrap.com/docs/6.0/getting-started/ai/

The base framework components should be built in `src/...`.

The documentation website (`doc/...`) is built based on Bootstrap. Each component page should be placed in `doc/src/pages/...`.

For Icons, Container, Row, Col, Menu, Button, Alert, Navbar, Input, etc... have a specific components, that should be used always.

So, when generating the documentation examples and contents, the existing components should always be used.

Each page section needs to be placed in a separate component inside the respective page component.

Explanations need to be shorter, clearer, and focused on how to use the XSO/ui components, props, and features, while retaining Bootstrap context only as supporting detail.

Create or update the existing components to support all Bootstrap features in the XSO style, but don't erase any extra features built into the XSO UI.

Be careful, this is not a React framework! It is an XSO framework! So, to return the component content, the `this.view(() => ...)` is used.

Be aware that the Bootstrap component page has `Requires JS`, so the component requires a JavaScript implementation adapted to the reference and changes of the XSO:

```js
import com from "@xso/com";
import {Component as ComponentBootstrap} from "bootstrap";

const Component = com(function Component() {
  const ref = this.ref();
  this.changes([ref], () => {
    new ComponentBootstrap(ref.current, {});
  });
  this.view(()=> [
    ref.set({ div: {
      _: "...",
    } })
  ]);
});

export default Component;
```
