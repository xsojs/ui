import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";
import {themeColors} from "../helpers.js";

function LinkColor() {
    this.view(() => [
        { h3: { _: 'Link color' } },
        { p: { _: 'Use Alert.Link inside an Alert to render a link with the matching .alert-link color.' } },
        { [ExampleBlock]: {
            example: themeColors.map(({ theme, label }) => ({
                [Alert]: {
                    theme,
                    _: { p: { _: [
                        `A simple ${label.toLowerCase()} alert with `,
                        { [Alert.Link]: { href: '#', _: 'an example link' } },
                        '. Give it a click if you like.',
                    ] } },
                },
            })),
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function AlertLinkExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'primary',
                            _: { p: { _: [
                                'A simple primary alert with ',
                                { [Alert.Link]: { href: '#', _: 'an example link' } },
                                '. Give it a click if you like.',
                            ] } },
                        } },
                    ]);
                }

                export default com(AlertLinkExample);
            `
        } },
    ]);
}

export default com(LinkColor);
