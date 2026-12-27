import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, H1, H2, H3, H4, H5, H6} from "@xso/ui";

function heading(tag) {
    return {
        [tag]: { _: [
            'Example heading ',
            { [Badge]: { _: 'New' } },
        ] },
    };
}

function Headings() {
    this.view(() => [
        { h3: { _: 'Headings' } },
        { p: { _: 'Badge inherits the font size of its parent element, so it scales automatically inside headings.' } },
        { [ExampleBlock]: {
            example: [
                heading(H1),
                heading(H2),
                heading(H3),
                heading(H4),
                heading(H5),
                heading(H6),
            ],
            code: `
                import com from "@xso/com";

                import {Badge, H1, H2, H3, H4, H5, H6} from "@xso/ui";

                function HeadingBadgesExample() {
                    this.view(() => [
                        { [H1]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                        { [H2]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                        { [H3]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                        { [H4]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                        { [H5]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                        { [H6]: { _: ['Example heading ', { [Badge]: { _: 'New' } }] } },
                    ]);
                }

                export default com(HeadingBadgesExample);
            `
        } },
    ]);
}

export default com(Headings);
