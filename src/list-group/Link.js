import com from "@xso/com";

import Item from "./Item";

const Link = com(function Link(props) {
    this.view(()=> [
        { [Item]: {
            ...props,
            tag: 'a',
        } }
    ]);
});

export default Link;
