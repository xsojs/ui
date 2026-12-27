import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge} from "@xso/ui";
import {themeColors} from "../helpers";

function badgeList(mode = null) {
    return themeColors.map(({ theme, label }) => ({
        [Badge]: {
            theme,
            ...(mode ? { mode } : {}),
            _: label,
        },
    }));
}

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme to a Bootstrap theme color. Badges come in solid, subtle, and outline variants through the mode prop.' } },
        { [ExampleBlock]: {
            example: badgeList(),
            code: `
                import com from "@xso/com";

                import {Badge} from "@xso/ui";

                function SolidBadgesExample() {
                    this.view(() => [
                        { [Badge]: { theme: 'primary', _: 'Primary' } },
                        { [Badge]: { theme: 'accent', _: 'Accent' } },
                        { [Badge]: { theme: 'success', _: 'Success' } },
                        { [Badge]: { theme: 'danger', _: 'Danger' } },
                    ]);
                }

                export default com(SolidBadgesExample);
            `
        } },
        { [ExampleBlock]: {
            example: badgeList('subtle'),
            code: `
                import com from "@xso/com";

                import {Badge} from "@xso/ui";

                function SubtleBadgesExample() {
                    this.view(() => [
                        { [Badge]: { mode: 'subtle', theme: 'primary', _: 'Primary' } },
                        { [Badge]: { mode: 'subtle', theme: 'success', _: 'Success' } },
                        { [Badge]: { mode: 'subtle', theme: 'danger', _: 'Danger' } },
                    ]);
                }

                export default com(SubtleBadgesExample);
            `
        } },
        { [ExampleBlock]: {
            example: badgeList('outline'),
            code: `
                import com from "@xso/com";

                import {Badge} from "@xso/ui";

                function OutlineBadgesExample() {
                    this.view(() => [
                        { [Badge]: { mode: 'outline', theme: 'primary', _: 'Primary' } },
                        { [Badge]: { mode: 'outline', theme: 'success', _: 'Success' } },
                        { [Badge]: { mode: 'outline', theme: 'danger', _: 'Danger' } },
                    ]);
                }

                export default com(OutlineBadgesExample);
            `
        } },
        { p: { _: 'Color is visual only. Make sure the badge meaning is clear from its text or add hidden text when needed.' } },
    ]);
}

export default com(Variants);
