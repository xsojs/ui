import com from "@xso/com";

import Link from "./Link";

const Button = com(function Button(props) {
    this.view(()=> [
        { [Link]: {
            ...props,
            tag: 'button',
        } }
    ]);
});

export default Button;
