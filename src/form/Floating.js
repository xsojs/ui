import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Floating = com(function Floating(props) {
    const {
        always = false,
        _
    } = props;
    let cssClass = 'form-floating';
    if (always) {
        cssClass += ' form-floating-always';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

export default Floating;
