import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Breadcrumb} from "@xso/ui";
import {linkItem, divider} from "../helpers";

function dotsIcon() {
    return { svg: {
        viewBox: '0 0 16 16',
        width: 16,
        height: 16,
        fill: 'currentcolor',
        _: [
            { circle: { cx: 2, cy: 8, r: 2 } },
            { circle: { cx: 8, cy: 8, r: 2 } },
            { circle: { cx: 14, cy: 8, r: 2 } },
        ],
    } };
}

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Use Breadcrumb with Breadcrumb.Item elements and Breadcrumb.Divider separators. Set active on the current page link and its item to apply .active and aria-current="page".' } },
        { [ExampleBlock]: {
            example: [
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider(),
                    linkItem('Library'),
                    divider(),
                    linkItem('Data', { active: true, ariaCurrent: true }),
                ] } },
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider(),
                    linkItem('', { content: dotsIcon() }),
                    divider(),
                    linkItem('Documents'),
                    divider(),
                    linkItem('2026', { active: true, ariaCurrent: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Breadcrumb} from "@xso/ui";

                function BreadcrumbExample() {
                    this.view(() => [
                        { [Breadcrumb]: { _: [
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Home' } },
                            } },
                            { [Breadcrumb.Divider]: {} },
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Library' } },
                            } },
                            { [Breadcrumb.Divider]: {} },
                            { [Breadcrumb.Item]: { active: true, _: {
                                [Breadcrumb.Link]: { href: '#', active: true, _: 'Data' },
                            } } },
                        ] } },
                    ]);
                }

                export default com(BreadcrumbExample);
            `
        } },
    ]);
}

export default com(Example);
