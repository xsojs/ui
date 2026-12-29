import {Breadcrumb} from "@xso/ui";

export function linkItem(label, { href = null, active = false, ariaCurrent = false, content = null } = {}) {
    const linkProps = {
        active,
        _: content || label,
    };
    if (href !== null && href !== undefined) {
        linkProps.href = href;
    }
    return { [Breadcrumb.Item]: {
        ...(ariaCurrent ? { active: true } : {}),
        _: { [Breadcrumb.Link]: linkProps },
    } };
}

export function divider(content = null) {
    return { [Breadcrumb.Divider]: {
        ...(content !== null ? { _: content } : {}),
    } };
}
