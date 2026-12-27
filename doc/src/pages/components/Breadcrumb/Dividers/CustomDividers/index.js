import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Breadcrumb} from "@xso/ui";
import {linkItem, divider} from "../../helpers";

function CustomDividers() {
    this.view(() => [
        { h4: { _: 'Custom dividers' } },
        { p: { _: 'Place any custom content inside Breadcrumb.Divider, including different characters, icons, or decorative elements.' } },
        { [ExampleBlock]: {
            example: [
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider('›'),
                    linkItem('Library'),
                    divider('›'),
                    linkItem('Data', { active: true, ariaCurrent: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Breadcrumb} from "@xso/ui";

                function CustomDividerExample() {
                    this.view(() => [
                        { [Breadcrumb]: { _: [
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Home' } },
                            } },
                            { [Breadcrumb.Divider]: { _: '›' } },
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Library' } },
                            } },
                            { [Breadcrumb.Divider]: { _: '›' } },
                            { [Breadcrumb.Item]: { active: true, _: {
                                [Breadcrumb.Link]: { href: '#', active: true, _: 'Data' },
                            } } },
                        ] } },
                    ]);
                }

                export default com(CustomDividerExample);
            `
        } },
    ]);
}

export default com(CustomDividers);
