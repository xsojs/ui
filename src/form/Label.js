import com from "@xso/com";

import baseProps from "../utils/baseProps";
import gridSupport from "../utils/gridSupport";

const Label = com(function Label(props) {
    const {
        button = false, mode = null, outline = false,
        check = false, floating = false,
        colForm = false, size = null,
        _
    } = props;
    let cssClass = '';
    if (button) {
        cssClass = outline ? 'btn-outline' : 'btn-solid';
        if (mode) {
            cssClass += ` theme-${mode}`;
        }
    } else if (!check && !floating) {
        if (colForm) {
            cssClass = 'col-form-label';
            if (size === 'lg' || size === 'large') {
                cssClass += ' col-form-label-lg';
            } else if (size === 'sm' || size === 'small') {
                cssClass += ' col-form-label-sm';
            }
        } else {
            cssClass = 'form-label';
        }
    }
    this.view(()=> gridSupport(
        props,
        { label: {
            for: props.for,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ));
});

export default Label;
