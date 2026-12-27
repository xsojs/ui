import com from "@xso/com";

import Input from "./Input";

const Range = com(function Range(props) {
    const {
        theme = null,
        bubble = false,
        class: className = null,
        style = null,
        inputClass = null,
        _,
        ...inputProps
    } = props;
    let cssClass = 'form-range';
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (className) {
        cssClass += ` ${className}`;
    }
    const wrapperProps = { class: cssClass };
    if (style) {
        wrapperProps.style = style;
    }
    if (bubble) {
        wrapperProps['data-bs-bubble'] = true;
    }
    const input = { [Input]: {
        ...inputProps,
        type: 'range',
        class: inputClass,
    } };
    this.view(()=> [
        { div: {
            ...wrapperProps,
            _: input,
        } }
    ]);
});

export default Range;
