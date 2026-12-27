import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Breadcrumb} from "@xso/ui";
import {linkItem, divider} from "../../helpers";

function TextDividers() {
    this.view(() => [
        { h4: { _: 'Text dividers' } },
        { p: { _: 'Add a text character inside Breadcrumb.Divider to use a simple text separator.' } },
        { [ExampleBlock]: {
            example: [
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider('/'),
                    linkItem('Library'),
                    divider('/'),
                    linkItem('Data', { active: true, ariaCurrent: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Breadcrumb} from "@xso/ui";

                function TextDividerExample() {
                    this.view(() => [
                        { [Breadcrumb]: { _: [
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Home' } },
                            } },
                            { [Breadcrumb.Divider]: { _: '/' } },
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Library' } },
                            } },
                            { [Breadcrumb.Divider]: { _: '/' } },
                            { [Breadcrumb.Item]: { active: true, _: {
                                [Breadcrumb.Link]: { href: '#', active: true, _: 'Data' },
                            } } },
                        ] } },
                    ]);
                }

                export default com(TextDividerExample);
            `
        } },
    ]);
}

export default com(TextDividers);
