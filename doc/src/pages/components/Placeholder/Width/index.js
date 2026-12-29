import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Placeholder} from "@xso/ui";

function Width() {
    this.view(() => [
        { h3: { _: 'Width' } },
        { p: { _: 'Set placeholder width through grid column classes such as col-6, width utilities such as w-75, inline style, or the width prop.' } },
        { [ExampleBlock]: {
            example: [
                { [Placeholder]: { class: 'col-6' } },
                { [Placeholder]: { class: 'w-75' } },
                { [Placeholder]: { width: '25%' } },
            ],
            code: `
                import com from "@xso/com";

                import {Placeholder} from "@xso/ui";

                function PlaceholderWidthExample() {
                    this.view(() => [
                        { [Placeholder]: { class: 'col-6' } },
                        { [Placeholder]: { class: 'w-75' } },
                        { [Placeholder]: { width: '25%' } },
                    ]);
                }

                export default com(PlaceholderWidthExample);
            `
        } },
    ]);
}

export default com(Width);
