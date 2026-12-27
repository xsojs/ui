import {Breadcrumb} from "@xso/ui";

export function linkItem(label, { href = '#', active = false, ariaCurrent = false, content = null } = {}) {
    return { [Breadcrumb.Item]: {
        ...(ariaCurrent ? { active: true } : {}),
        _: { [Breadcrumb.Link]: {
            href,
            active,
            _: content || label,
        } },
    } };
}

export function divider(content = null) {
    return { [Breadcrumb.Divider]: {
        ...(content !== null ? { _: content } : {}),
    } };
}
