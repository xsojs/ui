import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function BlockButtons() {
    this.view(() => [
        { h3: { _: 'Block buttons' } },
        { p: { _: 'Wrap Button components in a .d-grid container with gap utilities to stack full-width buttons.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-grid gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-grid gap-2',
                            _: [
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Add .md:d-block to stack buttons on small screens and display them inline from the md breakpoint up.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-grid gap-2 md:d-block',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-grid gap-2 md:d-block',
                            _: [
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Use column utility classes such as .col-6 to control the width, and .mx-auto to center the stack.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-grid gap-2 col-6 mx-auto',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-grid gap-2 col-6 mx-auto',
                            _: [
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Add flex alignment utilities to position the buttons horizontally, and margin utilities such as .md:me-2 to space them.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-grid gap-2 md:d-flex md:justify-content-end',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', class: 'md:me-2', _: 'Button' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-grid gap-2 md:d-flex md:justify-content-end',
                            _: [
                                { [Button]: { mode: 'solid', theme: 'primary', class: 'md:me-2', _: 'Button' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(BlockButtons);
