import com from "@xso/com";

import Input from "./Input";

const Switch = com(function Switch(props) {
    const {
        theme = null,
        size = null,
        class: className = null,
        style = null,
        inputClass = null,
        _,
        ...inputProps
    } = props;
    let cssClass = 'switch';
    if (size === 'sm' || size === 'small') {
        cssClass += ' switch-sm';
    } else if (size === 'lg' || size === 'large') {
        cssClass += ' switch-lg';
    }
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
    const input = { [Input]: {
        ...inputProps,
        type: 'checkbox',
        switch: true,
        class: inputClass,
    } };
    this.view(()=> [
        { div: {
            ...wrapperProps,
            _: input,
        } }
    ]);
});

export default Switch;
