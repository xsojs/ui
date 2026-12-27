import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge} from "@xso/ui";

function Examples() {
    this.view(() => [
        { h3: { _: 'Examples' } },
        { p: { _: 'Badges are small static display components used for status, counts, or labels. They scale with the parent font size. Use theme for color and mode for the solid, subtle, or outline variant.' } },
        { [ExampleBlock]: {
            example: [
                { [Badge]: { theme: 'primary', _: 'New' } },
                { span: { _: ' ' } },
                { [Badge]: { mode: 'subtle', theme: 'primary', _: 'New' } },
                { span: { _: ' ' } },
                { [Badge]: { mode: 'outline', theme: 'primary', _: 'New' } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge} from "@xso/ui";

                function BadgeExample() {
                    this.view(() => [
                        { [Badge]: { theme: 'primary', _: 'New' } },
                        { [Badge]: { mode: 'subtle', theme: 'primary', _: 'New' } },
                        { [Badge]: { mode: 'outline', theme: 'primary', _: 'New' } },
                    ]);
                }

                export default com(BadgeExample);
            `
        } },
    ]);
}

export default com(Examples);
