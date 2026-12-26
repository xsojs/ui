import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Sizes() {
    this.view(() => [
        { h3: { _: 'Sizes' } },
        { p: { _: 'Fancy larger or smaller buttons? Add .btn-lg or .btn-sm for additional sizes.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'lg', _: 'Large button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'lg', _: 'Large button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'lg', _: 'Large button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'lg', _: 'Large button' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Small button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', _: 'Small button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Small button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', _: 'Small button' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'xs', _: 'Extra small button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'xs', _: 'Extra small button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', size: 'xs', _: 'Extra small button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'xs', _: 'Extra small button' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'You can even roll your own custom sizing with CSS variables:' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    style: {
                        '--bs-btn-padding-y': '.25rem',
                        '--bs-btn-padding-x': '.5rem',
                        '--bs-btn-font-size': '.75rem',
                    },
                    _: 'Custom button'
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            style: {
                                '--bs-btn-padding-y': '.25rem',
                                '--bs-btn-padding-x': '.5rem',
                                '--bs-btn-font-size': '.75rem',
                            },
                            _: 'Custom button'
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(Sizes);
