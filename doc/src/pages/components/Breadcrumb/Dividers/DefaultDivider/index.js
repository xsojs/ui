import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Breadcrumb} from "@xso/ui";
import {linkItem, divider} from "../../helpers";

function DefaultDivider() {
    this.view(() => [
        { h4: { _: 'Default divider' } },
        { p: { _: 'Leave Breadcrumb.Divider empty to use the built-in chevron. Customize it globally with --bs-breadcrumb-divider-icon, --bs-breadcrumb-divider-width, and --bs-breadcrumb-divider-height.' } },
        { [ExampleBlock]: {
            example: [
                { [Breadcrumb]: { _: [
                    linkItem('Home'),
                    divider(),
                    linkItem('Library', { active: true, ariaCurrent: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Breadcrumb} from "@xso/ui";

                function DefaultDividerExample() {
                    this.view(() => [
                        { [Breadcrumb]: { _: [
                            { [Breadcrumb.Item]: {
                                _: { [Breadcrumb.Link]: { href: '#', _: 'Home' } },
                            } },
                            { [Breadcrumb.Divider]: {} },
                            { [Breadcrumb.Item]: { active: true, _: {
                                [Breadcrumb.Link]: { href: '#', active: true, _: 'Library' },
                            } } },
                        ] } },
                    ]);
                }

                export default com(DefaultDividerExample);
            `
        } },
    ]);
}

export default com(DefaultDivider);
