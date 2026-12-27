import com from "@xso/com";

import Input from "./Input";

const Radio = com(function Radio(props) {
    this.view(()=> [
        { [Input]: {
            ...props,
            type: 'radio'
        } }
    ]);
});

export default Radio;
