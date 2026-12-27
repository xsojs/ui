import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Group(props) {
    const {
        role = 'group',
        size,
        divider = false,
        vertical = false,
        ariaLabel = null,
        ariaLabelledBy = null,
        _
    } = props;
    let cssClass = 'btn-group';
    if (vertical) {
        cssClass = 'btn-group-vertical';
    }
    if (divider) {
        cssClass += ' btn-group-divider';
    }
    if (size) {
        if (size === 'lg') {
            cssClass += ' btn-group-lg';
        } else if (size === 'sm') {
            cssClass += ' btn-group-sm';
        } else if (size === 'xs') {
            cssClass += ' btn-group-xs';
        }
    }
    const extraProps = {
        role
    };
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaLabelledBy) {
        extraProps['aria-labelledby'] = ariaLabelledBy;
    }
    this.view(()=> {
        return [
            { div: {
                ...extraProps,
                ...baseProps(props, { class: cssClass }),
                _
            } }
        ];
    });
}

export default com(Group);
