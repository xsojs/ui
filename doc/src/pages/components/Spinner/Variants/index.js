import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Spinner} from "@xso/ui";
import {themeColors} from "../helpers";

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Spinners use currentColor for their appearance. Set theme to apply a text color utility class such as fg-primary, or use class with any text color utility.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-3', _: [
                    { div: { class: 'd-flex flex-wrap align-items-center gap-3', _: themeColors.map(({ theme }) => ({
                        [Spinner]: { theme },
                    })) } },
                    { div: { class: 'd-flex flex-wrap align-items-center gap-3', _: themeColors.map(({ theme }) => ({
                        [Spinner]: { type: 'grow', theme },
                    })) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Spinner} from "@xso/ui";

                function SpinnerVariantsExample() {
                    this.view(() => [
                        { [Spinner]: { theme: 'primary' } },
                        { [Spinner]: { theme: 'accent' } },
                        { [Spinner]: { theme: 'success' } },
                        { [Spinner]: { type: 'grow', theme: 'primary' } },
                        { [Spinner]: { type: 'grow', theme: 'accent' } },
                    ]);
                }

                export default com(SpinnerVariantsExample);
            `
        } },
    ]);
}

export default com(Variants);
