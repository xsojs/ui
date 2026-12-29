import com from "@xso/com";

import baseProps from "../utils/baseProps";

const StepperOverflow = com(function StepperOverflow(props) {
    const {
        tag = 'div',
        tabindex = 0,
        role = null,
        ariaLabel = null,
        _
    } = props;
    const tagName = tag || 'div';
    const extraProps = {};
    if (tabindex !== null && tabindex !== undefined) {
        extraProps.tabindex = tabindex;
    }
    if (role) {
        extraProps.role = role;
    } else if (ariaLabel) {
        extraProps.role = 'region';
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: 'stepper-overflow' }),
            _
        } }
    ]);
});

export default StepperOverflow;
