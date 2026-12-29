import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Placeholder} from "@xso/ui";

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'The size of placeholders is based on the typographic style of the parent element. Set size to lg, sm, or xs for larger or smaller placeholders.' } },
        { [ExampleBlock]: {
            example: [
                { [Placeholder]: { class: 'col-12', size: 'lg' } },
                { [Placeholder]: { class: 'col-12' } },
                { [Placeholder]: { class: 'col-12', size: 'sm' } },
                { [Placeholder]: { class: 'col-12', size: 'xs' } },
            ],
            code: `
                import com from "@xso/com";

                import {Placeholder} from "@xso/ui";

                function PlaceholderSizingExample() {
                    this.view(() => [
                        { [Placeholder]: { class: 'col-12', size: 'lg' } },
                        { [Placeholder]: { class: 'col-12' } },
                        { [Placeholder]: { class: 'col-12', size: 'sm' } },
                        { [Placeholder]: { class: 'col-12', size: 'xs' } },
                    ]);
                }

                export default com(PlaceholderSizingExample);
            `
        } },
    ]);
}

export default com(Sizing);
