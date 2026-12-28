import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";
import {themeColors} from "../helpers";

function cards(subtle = false) {
    return themeColors.map(({ theme, label }) => ({
        [Card]: {
            theme,
            subtle,
            _: [
                { [Card.Header]: { _: label } },
                { [Card.Body]: { _: [
                    { [H4]: { _: 'Card title' } },
                    { p: { _: 'Card text…' } },
                ] } },
            ],
        },
    }));
}

function code(subtle = false) {
    return themeColors.map(({ theme, label }) => `
        <div class="card${subtle ? ' card-subtle' : ''} theme-${theme}">
            <div class="card-header">${label}</div>
            <div class="card-body">
                <h4>Card title</h4>
                <p>Card text…</p>
            </div>
        </div>`).join('');
}

function ThemeVariants() {
    this.view(() => [
        { h3: { _: 'Theme variants' } },
        { p: { _: 'Set theme on Card to use contextual background and border colors. Set subtle to swap to a softer background and border.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-grid grid grid-cols-1 md:grid-cols-2 gap-4', _: cards(false) } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                // Repeat for each theme color${code(false)}
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-grid grid grid-cols-1 md:grid-cols-2 gap-4', _: cards(true) } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                // Set subtle: true for the softer variant${code(true)}
            `
        } },
    ]);
}

export default com(ThemeVariants);
