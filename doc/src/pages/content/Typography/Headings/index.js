import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {H1, H2, H3, H4, H5, H6} from "@xso/ui";

function Headings() {
    this.view(() => [
        { h3: { _: 'Headings' } },
        { p: { _: 'Use H1 through H6 for semantic headings. Each component renders its matching HTML heading element.' } },
        { [ExampleBlock]: {
            example: [
                { [H1]: { _: 'h1. Bootstrap heading' } },
                { [H2]: { _: 'h2. Bootstrap heading' } },
                { [H3]: { _: 'h3. Bootstrap heading' } },
                { [H4]: { _: 'h4. Bootstrap heading' } },
                { [H5]: { _: 'h5. Bootstrap heading' } },
                { [H6]: { _: 'h6. Bootstrap heading' } },
            ],
            code: `
                import com from "@xso/com";

                import {H1, H2, H3, H4, H5, H6} from "@xso/ui";

                function HeadingsExample() {
                    this.view(() => [
                        { [H1]: { _: 'h1. Bootstrap heading' } },
                        { [H2]: { _: 'h2. Bootstrap heading' } },
                        { [H3]: { _: 'h3. Bootstrap heading' } },
                        { [H4]: { _: 'h4. Bootstrap heading' } },
                        { [H5]: { _: 'h5. Bootstrap heading' } },
                        { [H6]: { _: 'h6. Bootstrap heading' } },
                    ]);
                }

                export default com(HeadingsExample);
            `
        } },
        { p: { _: 'Use .h1 through .h6 classes when you need heading styles on another element.' } },
        { [ExampleBlock]: {
            example: [
                { p: { class: 'h1', _: 'h1. Bootstrap heading' } },
                { p: { class: 'h2', _: 'h2. Bootstrap heading' } },
                { p: { class: 'h3', _: 'h3. Bootstrap heading' } },
                { p: { class: 'h4', _: 'h4. Bootstrap heading' } },
                { p: { class: 'h5', _: 'h5. Bootstrap heading' } },
                { p: { class: 'h6', _: 'h6. Bootstrap heading' } },
            ],
            code: `
                import com from "@xso/com";

                function HeadingsExample() {
                    this.view(() => [
                        { p: { class: 'h1', _: 'h1. Bootstrap heading' } },
                        { p: { class: 'h2', _: 'h2. Bootstrap heading' } },
                        { p: { class: 'h3', _: 'h3. Bootstrap heading' } },
                        { p: { class: 'h4', _: 'h4. Bootstrap heading' } },
                        { p: { class: 'h5', _: 'h5. Bootstrap heading' } },
                        { p: { class: 'h6', _: 'h6. Bootstrap heading' } },
                    ]);
                }

                export default com(HeadingsExample);
            `
        } },
        { p: { _: 'For more control over font size and line-height, use Bootstrap’s font size utilities.' } },
    ]);
}

export default com(Headings);
