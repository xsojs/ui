import com from "@xso/com";

import Input from "./Input";

const Checkbox = com(function Checkbox(props) {
    this.view(()=> [
        { [Input]: {
            ...props,
            type: 'checkbox'
        } }
    ]);
});

export default Checkbox;
