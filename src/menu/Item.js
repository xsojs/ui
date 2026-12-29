import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
  const {
    tag = 'a',
    type = 'button',
    href = '#',
    active = false,
    disabled = false,
    selected = false,
    theme = null,
    mode = null,
    ariaCurrent,
    ariaExpanded,
    ariaHasPopup,
    _
  } = props;
  let cssClass = 'menu-item';
  if (active) {
    cssClass += ' active';
  }
  if (selected) {
    cssClass += ' selected';
  }
  const variant = theme || mode;
  if (variant) {
    cssClass += ` theme-${variant}`;
  }
  const extraProps = {};
  const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
  if (!hasClickHandler && tag === 'a' && href === '#') {
    extraProps.onClick = (event) => event.preventDefault();
  }
  if (disabled) {
    cssClass += ' disabled';
    if (tag === 'a') {
      extraProps['aria-disabled'] = 'true';
    }
  }
  if (ariaCurrent !== undefined && ariaCurrent !== null) {
    extraProps['aria-current'] = ariaCurrent === true ? 'true' : ariaCurrent === false ? 'false' : String(ariaCurrent);
  }
  if (ariaExpanded === true) {
    extraProps['aria-expanded'] = 'true';
  } else if (ariaExpanded === false) {
    extraProps['aria-expanded'] = 'false';
  }
  if (ariaHasPopup !== undefined && ariaHasPopup !== null) {
    extraProps['aria-haspopup'] = ariaHasPopup === true ? 'true' : ariaHasPopup === false ? 'false' : String(ariaHasPopup);
  }
  this.view(() => {
    if (tag === 'a') {
      if (href) {
        extraProps.href = href;
      }
      return [
        {
          a: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
          }
        }
      ];
    }
    const disabledProps = {};
    if (disabled) {
      disabledProps.disabled = true;
    }
    if (tag === 'button') {
      return [
        {
          button: {
            type,
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            ...disabledProps,
            _
          }
        }
      ];
    }
    return [
      {
        [tag]: {
          ...extraProps,
          ...baseProps(props, { class: cssClass }),
          ...disabledProps,
          _
        }
      }
    ];
  });
}

export default com(Item);
