import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Examples() {
    this.view(() => [
        { h3: { _: 'Examples' } },
        { p: { _: 'Wrap a series of Button components in Button.Group. Set role and ariaLabel so assistive technologies announce the group.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Basic example', _: [
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Middle' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Basic example', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Middle' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(ButtonGroupExample);
            `
        } },
        { p: { _: 'Button.Group also works with links by setting tag to a on Button.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { role: null, _: [
                    { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', active: true, ariaCurrent: 'page', _: 'Active link' } },
                    { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Link' } },
                    { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Link' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonGroupLinksExample() {
                    this.view(() => [
                        { [Button.Group]: { _: [
                            { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', active: true, _: 'Active link' } },
                            { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Link' } },
                            { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Link' } },
                        ] } },
                    ]);
                }

                export default com(ButtonGroupLinksExample);
            `
        } },
    ]);
}

export default com(Examples);
