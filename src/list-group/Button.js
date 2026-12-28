import com from "@xso/com";

import Item from "./Item";

const Button = com(function Button(props) {
    this.view(()=> [
        { [Item]: {
            ...props,
            tag: 'button',
        } }
    ]);
});

export default Button;
