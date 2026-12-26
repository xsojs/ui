import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";

function Icons() {
    this.view(() => [
        { h3: { _: 'With icons' } },
        { p: { _: 'Alert is already a flex container. Add flex utilities such as align-items-center and include an SVG icon with flex-shrink-0.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    theme: 'primary',
                    class: 'align-items-center',
                    _: [
                        { svg: {
                            class: 'bi flex-shrink-0',
                            viewBox: '0 0 16 16',
                            width: 16,
                            height: 16,
                            style: {
                                fill: 'currentColor'
                            },
                            role: 'img',
                            'aria-label': 'Warning:',
                            _: { path: {
                                d: 'M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
                            } },
                        } },
                        { p: { _: 'An example alert with an icon' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function AlertIconExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'primary',
                            class: 'align-items-center',
                            _: [
                                { svg: {
                                    class: 'bi flex-shrink-0',
                                    viewBox: '0 0 16 16',
                                    role: 'img',
                                    'aria-label': 'Warning:',
                                    _: { path: { d: '...' } },
                                } },
                                { p: { _: 'An example alert with an icon' } },
                            ],
                        } },
                    ]);
                }

                export default com(AlertIconExample);
            `
        } },
    ]);
}

export default com(Icons);
