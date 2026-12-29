import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Placeholder} from "@xso/ui";

function Basic() {
    this.view(() => [
        { h3: { _: 'Basic example' } },
        { p: { _: 'Create placeholders with Placeholder and a width class such as col-6. Placeholders can replace text inside an element or be added as a modifier class to an existing component.' } },
        { [ExampleBlock]: {
            example: [
                { p: { 'aria-hidden': true, _: [
                    { [Placeholder]: { class: 'col-6' } },
                ] } },
                { [Placeholder]: { tag: 'a', class: 'btn-solid theme-primary col-4', disabled: true } },
            ],
            code: `
                import com from "@xso/com";

                import {Placeholder} from "@xso/ui";

                function PlaceholderBasicExample() {
                    this.view(() => [
                        { p: { 'aria-hidden': true, _: [
                            { [Placeholder]: { class: 'col-6' } },
                        ] } },
                        { [Placeholder]: { tag: 'a', class: 'btn-solid theme-primary col-4', disabled: true } },
                    ]);
                }

                export default com(PlaceholderBasicExample);
            `
        } },
        { p: { _: 'The loading behavior of placeholders depends on how your application swaps placeholder markup with real content and announces loading state to assistive technologies.' } },
    ]);
}

export default com(Basic);
