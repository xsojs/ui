import com from "@xso/com";
import {isObject} from "@xso/utils";

import baseProps from "../utils/baseProps";

const variants = ['solid', 'subtle', 'outline'];

function Badge(props) {
    const {
        theme = null,
        mode = null,
        variant = null,
        pill = false,
        size = null,
        tag = 'span',
        href = null,
        link,
        _
    } = props;
    let badgeMode = variant || mode;
    let badgeTheme = theme;
    if (badgeMode && !variants.includes(badgeMode)) {
        if (!badgeTheme) {
            badgeTheme = badgeMode;
        }
        badgeMode = 'solid';
    }
    let cssClass = 'badge';
    if (badgeMode === 'subtle' || badgeMode === 'outline') {
        cssClass += ` badge-${badgeMode}`;
    }
    if (badgeTheme) {
        cssClass += ` theme-${badgeTheme}`;
    }
    if (size === 'lg' || size === 'large') {
        cssClass += ' badge-lg';
    }
    if (pill) {
        cssClass += ` rounded-pill`;
    }
    const extraProps = {};
    this.view(()=> {
        if (link) {
            const linkProps = isObject(link) ? { ...link } : {};
            if (linkProps.class) {
                cssClass += ` ${linkProps.class}`;
                delete linkProps.class;
            }
            if (href && !linkProps.href) {
                linkProps.href = href;
            }
            return [
                { a: {
                    ...baseProps(props, { class: cssClass }),
                    ...linkProps,
                    _
                } }
            ];
        }
        if (tag === 'a') {
            if (href) {
                extraProps.href = href;
            }
            return [
                { a: {
                    ...extraProps,
                    ...baseProps(props, { class: cssClass }),
                    _
                } }
            ];
        }
        return [
            { [tag]: {
                ...extraProps,
                ...baseProps(props, { class: cssClass }),
                _
            } }
        ];
    });
}

export default com(Badge);
