import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Placeholder} from "@xso/ui";
import {themeColors} from "../helpers";

function Color() {
    this.view(() => [
        { h3: { _: 'Color' } },
        { p: { _: 'By default, placeholders use currentColor. Set theme to apply a Bootstrap bg-* utility class, or use class with background utilities and custom styles.' } },
        { [ExampleBlock]: {
            example: [
                { [Placeholder]: { class: 'col-9' } },
                ...themeColors.map(({ theme }) => ({
                    [Placeholder]: { class: 'col-6', theme },
                })),
            ],
            code: `
                import com from "@xso/com";

                import {Placeholder} from "@xso/ui";

                function PlaceholderColorExample() {
                    this.view(() => [
                        { [Placeholder]: { class: 'col-9' } },
                        { [Placeholder]: { class: 'col-6', theme: 'primary' } },
                        { [Placeholder]: { class: 'col-6', theme: 'success' } },
                        { [Placeholder]: { class: 'col-6', theme: 'danger' } },
                        { [Placeholder]: { class: 'col-6', theme: 'secondary' } },
                    ]);
                }

                export default com(PlaceholderColorExample);
            `
        } },
    ]);
}

export default com(Color);
