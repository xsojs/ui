import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card} from "@xso/ui";

function Body() {
    this.view(() => [
        { h4: { _: 'Body' } },
        { p: { _: 'Use Card.Body whenever you need a padded section within a card. For simple cards, apply the body prop directly on Card.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { _: { [Card.Body]: { _: 'This is some text within a card body.' } } } },
                { [Card]: { body: true, _: 'This is some text within a card body.' } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardBodyExample() {
                    this.view(() => [
                        { [Card]: { _: { [Card.Body]: { _: 'This is some text within a card body.' } } } },
                        { [Card]: { body: true, _: 'This is some text within a card body.' } },
                    ]);
                }

                export default com(CardBodyExample);
            `
        } },
    ]);
}

export default com(Body);
