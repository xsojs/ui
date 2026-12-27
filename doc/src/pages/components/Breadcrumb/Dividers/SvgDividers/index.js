import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Breadcrumb} from "@xso/ui";
import {linkItem, divider} from "../../helpers";

function chevronSvg() {
    return { svg: {
        width: 16,
        height: 16,
        fill: 'currentColor',
        class: 'bi',
        viewBox: '0 0 16 16',
        _: [
            { path: {
                'fill-rule': 'evenodd',
                d: 'M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708',
            } },
            { path: {
                'fill-rule': 'evenodd',
                d: 'M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708',
            } },
        ],
    } };
}

function SvgDividers() {
    this.view(() => [
        { h4: { _: 'SVG dividers' } },
        { p: { _: 'Place an inline SVG inside Breadcrumb.Divider to use a custom icon. Use currentColor so the icon inherits the divider color.' } },
        { [ExampleBlock]: {
            example: [
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider(chevronSvg()),
                    linkItem('Library', { active: true, ariaCurrent: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Breadcrumb} from "@xso/ui";

                function SvgDividerExample() {
                    this.view(() => [
                        { [Breadcrumb]: { _: [
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Home' } },
                            } },
                            { [Breadcrumb.Divider]: {
                                _: { svg: {
                                    width: 16,
                                    height: 16,
                                    fill: 'currentColor',
                                    viewBox: '0 0 16 16',
                                    _: { path: { d: '...' } },
                                } },
                            } },
                            { [Breadcrumb.Item]: { active: true, _: {
                                [Breadcrumb.Link]: { href: '#', active: true, _: 'Library' },
                            } } },
                        ] } },
                    ]);
                }

                export default com(SvgDividerExample);
            `
        } },
    ]);
}

export default com(SvgDividers);
