import com from "@xso/com";
import { Toggler as BootstrapToggler } from "bootstrap";

import baseProps from "../utils/baseProps";

const Toggler = com(function Toggler(props) {
    const {
        tag = 'div',
        type = 'button',
        toggle = true,
        target = null,
        attribute = 'class',
        value = null,
        disabled = false,
        role = null,
        ariaLabel = null,
        _
    } = props;
    const tagName = tag || 'div';
    let cssClass = '';
    const extraProps = {};
    if (toggle !== false && toggle !== null && toggle !== undefined) {
        extraProps['data-bs-toggle'] = typeof toggle === 'string' ? toggle : 'toggler';
    }
    if (target) {
        extraProps['data-bs-target'] = target;
    }
    if (attribute !== null && attribute !== undefined && attribute !== '') {
        extraProps['data-bs-attribute'] = attribute;
    }
    if (value !== null && value !== undefined) {
        extraProps['data-bs-value'] = String(value);
    }
    if (role) {
        extraProps.role = role;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    const disabledProps = {};
    if (disabled) {
        if (tagName === 'button' || tagName === 'input') {
            disabledProps.disabled = true;
        } else {
            cssClass = 'disabled';
            extraProps['aria-disabled'] = 'true';
        }
    }
    if (tagName === 'button' || tagName === 'input') {
        extraProps.type = type;
    }
    const configKey = JSON.stringify({ attribute, value });
    const ref = this.ref();
    let toggler = null;
    let togglerElement = null;
    let togglerConfig = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        const shouldInit = value !== null && value !== undefined && element.hasAttribute('data-bs-value');
        if (toggler && (togglerElement !== element || togglerConfig !== configKey || !shouldInit)) {
            toggler.dispose();
            toggler = null;
        }
        if (!toggler && shouldInit) {
            const existing = BootstrapToggler.getInstance(element);
            toggler = existing || new BootstrapToggler(element);
        }
        togglerElement = element;
        togglerConfig = configKey;
    });
    this.unmount(() => {
        if (toggler) {
            toggler.dispose();
            toggler = null;
        }
    });
    this.view(()=> [
        ref.set({ [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            ...disabledProps,
            _
        } })
    ]);
});

export default Toggler;
