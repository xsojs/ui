import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";
import {themeColors} from "../helpers.js";

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme to a Bootstrap theme color to apply contextual styling. Theme colors adapt to color modes.' } },
        { [ExampleBlock]: {
            example: themeColors.map(({ theme, label }) => ({
                [Alert]: {
                    theme,
                    _: { p: { _: `A simple ${label.toLowerCase()} alert—check it out!` } },
                },
            })),
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function VariantsExample() {
                    this.view(() => [
                        { [Alert]: { theme: 'primary', _: 'A simple primary alert—check it out!' } },
                        { [Alert]: { theme: 'success', _: 'A simple success alert—check it out!' } },
                        { [Alert]: { theme: 'danger', _: 'A simple danger alert—check it out!' } },
                    ]);
                }

                export default com(VariantsExample);
            `
        } },
        { p: { _: 'Color is visual only. Make sure the alert’s meaning is clear from its text or other content.' } },
    ]);
}

export default com(Variants);
