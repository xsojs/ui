import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, Button} from "@xso/ui";

function Buttons() {
    this.view(() => [
        { h3: { _: 'Buttons' } },
        { p: { _: 'Place Badge inside Button or a link to show a counter or label.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    _: [
                        'Notifications ',
                        { [Badge]: { theme: 'danger', _: '4' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, Button} from "@xso/ui";

                function ButtonBadgeExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            _: [
                                'Notifications ',
                                { [Badge]: { theme: 'danger', _: '4' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonBadgeExample);
            `
        } },
        { p: { _: 'Badge content may be unclear to screen reader users without context. Add visually hidden text when the meaning is not obvious.' } },
    ]);
}

export default com(Buttons);
