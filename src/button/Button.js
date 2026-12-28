import com from "@xso/com";

import Group from "./Group";
import Toolbar from "./Toolbar";
import Close from "./Close";
import baseProps from "../utils/baseProps";

const Button = com(function Button(props) {
    const {
        tag = 'button',
        type = 'button',
        role,
        mode,
        theme,
        size,
        block = false,
        disabled = false,
        toggle,
        target,
        dismiss,
        commandfor,
        command,
        placement,
        offset,
        reference,
        autoClose,
        slide,
        slideTo,
        pauseLabel,
        playLabel,
        menuToggleSplit = false,
        navLink = false,
        navOverflowToggle = false,
        active = false,
        styled = false,
        icon = false,
        ariaLabel,
        ariaControls,
        ariaPressed,
        ariaExpanded,
        ariaCurrent,
        _
    } = props;
    let cssClass = navLink ? 'nav-link' : 'btn';
    if (mode) {
        if (mode === 'link') {
            cssClass = navLink ? 'nav-link' : 'btn btn-link';
        } else if (mode === 'base') {
            cssClass = navLink ? 'nav-link' : 'btn';
        } else if (!navLink) {
            cssClass = `btn-${mode}`;
        }
    } else if (icon) {
        cssClass = navLink ? 'nav-link btn-icon' : 'btn-icon';
    }
    if (styled) {
        cssClass += ' btn-styled';
    }
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (icon && mode) {
        cssClass += ' btn-icon';
    }
    if (size) {
        if (size === 'lg' || size === 'large') {
            cssClass += ' btn-lg';
        } else if (size === 'sm' || size === 'small') {
            cssClass += ' btn-sm';
        } else if (size === 'xs') {
            cssClass += ' btn-xs';
        }
    }
    if (block) {
        cssClass += ' btn-block';
    }
    if (active) {
        cssClass += ' active';
    }
    if (menuToggleSplit) {
        cssClass += ' menu-toggle-split';
    }
    if (navOverflowToggle) {
        cssClass += ' nav-overflow-toggle';
    }
    const extraProps = {};
    if (role !== null && role !== undefined) {
        extraProps.role = role;
    } else if (tag === 'a') {
        extraProps.role = 'button';
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaControls) {
        extraProps['aria-controls'] = ariaControls;
    }
    if (ariaPressed !== undefined && ariaPressed !== null) {
        extraProps['aria-pressed'] = ariaPressed === true ? 'true' : ariaPressed === false ? 'false' : String(ariaPressed);
    }
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'page' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    }
    const disabledProps = {};
    if (disabled === true) {
        if (tag === 'a') {
            cssClass += ' disabled';
            extraProps['aria-disabled'] = 'true';
            if (props.href) {
                extraProps.tabindex = '-1';
            }
        } else {
            disabledProps.disabled = true;
        }
    }
    if (toggle || navOverflowToggle) {
        extraProps['data-bs-toggle'] = toggle || (navOverflowToggle ? 'menu' : null);
    }
    if (target) {
        extraProps['data-bs-target'] = target;
    }
    if (dismiss) {
        extraProps['data-bs-dismiss'] = dismiss;
    }
    if (commandfor) {
        extraProps.commandfor = commandfor;
    }
    if (command) {
        extraProps.command = command;
    }
    if (placement) {
        extraProps['data-bs-placement'] = placement;
    }
    if (offset !== undefined && offset !== null) {
        extraProps['data-bs-offset'] = Array.isArray(offset) ? offset.join(',') : String(offset);
    }
    if (reference) {
        extraProps['data-bs-reference'] = reference;
    }
    if (autoClose !== undefined && autoClose !== null) {
        extraProps['data-bs-auto-close'] = autoClose === true ? 'true' : autoClose === false ? 'false' : String(autoClose);
    }
    if (slide) {
        extraProps['data-bs-slide'] = slide;
    }
    if (slideTo !== undefined && slideTo !== null) {
        extraProps['data-bs-slide-to'] = String(slideTo);
    }
    if (pauseLabel) {
        extraProps['data-bs-pause-label'] = pauseLabel;
    }
    if (playLabel) {
        extraProps['data-bs-play-label'] = playLabel;
    }
    if (ariaExpanded === true) {
        extraProps['aria-expanded'] = 'true';
    }
    if (ariaExpanded === false) {
        extraProps['aria-expanded'] = 'false';
    }
    if (navOverflowToggle && ariaExpanded !== true && ariaExpanded !== false) {
        extraProps['aria-expanded'] = 'false';
    }
    this.view(()=> {
        if (tag === 'a') {
            const { href } = props;
            if (href) {
                extraProps.href = href;
            }
            return [
                { a: {
                    ...extraProps,
                    ...baseProps(props, { class: cssClass }),
                    ...disabledProps,
                    _
                } }
            ];
        }
        if (tag === 'input') {
            const { value } = props;
            if (value) {
                extraProps.value = value;
            }
            return [
                { input: {
                    type,
                    ...extraProps,
                    ...baseProps(props, { class: cssClass }),
                    ...disabledProps,
                    _
                } }
            ];
        }
        return [
            { button: {
                ...extraProps,
                ...baseProps(props, { class: cssClass }),
                type,
                ...disabledProps,
                _
            } }
        ];
    });
});

Button.Group = Group;
Button.Toolbar = Toolbar;
Button.Close = Close;

export default Button;
