import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

const staticMenu = { show: true, static: true };

function MenuContent() {
    this.view(() => [
        { h3: { _: 'Menu content' } },
        { h4: { _: 'Headers' } },
        { p: { _: 'Use Menu.Header to label sections of actions inside a menu.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    ...anchorItems(['Action', 'Action']),
                    { [Menu.Header]: { _: 'Menu header' } },
                    { [Menu.Item]: { href: '#', _: 'Another action' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function HeaderMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Item]: { href: '#', _: 'Action' } },
                            { [Menu.Header]: { _: 'Menu header' } },
                            { [Menu.Item]: { href: '#', _: 'Another action' } },
                        ] } },
                    ]);
                }

                export default com(HeaderMenuExample);
            `
        } },
        { h4: { _: 'Dividers' } },
        { p: { _: 'Use Menu.Divider to separate groups of related menu items.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    ...anchorItems(['Action', 'Another action', 'Something else here']),
                    { [Menu.Divider]: {} },
                    { [Menu.Item]: { href: '#', _: 'Separated link' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function DividerMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Item]: { href: '#', _: 'Action' } },
                            { [Menu.Item]: { href: '#', _: 'Another action' } },
                            { [Menu.Divider]: {} },
                            { [Menu.Item]: { href: '#', _: 'Separated link' } },
                        ] } },
                    ]);
                }

                export default com(DividerMenuExample);
            `
        } },
        { h4: { _: 'Text' } },
        { p: { _: 'Place freeform text inside a menu with padding and margin utilities. Set a min-width style when needed.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, class: 'p-3 fg-2', style: { '--bs-menu-min-width': '240px' }, _: [
                    { p: { _: 'Some example text that’s free-flowing within the menu.' } },
                    { p: { class: 'mb-0', _: 'And this is more example text.' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function TextMenuExample() {
                    this.view(() => [
                        { [Menu]: {
                            show: true,
                            static: true,
                            class: 'p-3 fg-2',
                            style: { '--bs-menu-min-width': '240px' },
                            _: [
                                { p: { _: 'Some example text that’s free-flowing within the menu.' } },
                                { p: { class: 'mb-0', _: 'And this is more example text.' } },
                            ],
                        } },
                    ]);
                }

                export default com(TextMenuExample);
            `
        } },
        { h4: { _: 'Forms' } },
        { p: { _: 'Place a form inside a menu and use margin and padding utilities for spacing. Set a min-width style to constrain the menu width.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, style: { '--bs-menu-min-width': '300px' }, _: [
                    { form: {
                        class: 'd-flex flex-column gap-3 p-3',
                        _: [
                            { div: { _: [
                                { label: { for: 'exampleMenuFormEmail1', class: 'form-label', _: 'Email address' } },
                                { input: { type: 'email', class: 'form-control', id: 'exampleMenuFormEmail1', placeholder: 'email@example.com' } },
                            ] } },
                            { div: { _: [
                                { label: { for: 'exampleMenuFormPassword1', class: 'form-label', _: 'Password' } },
                                { input: { type: 'password', class: 'form-control', id: 'exampleMenuFormPassword1', placeholder: 'Password' } },
                            ] } },
                            { div: { class: 'form-field align-items-center', _: [
                                { input: { type: 'checkbox', id: 'exampleMenuFormCheck', class: 'check' } },
                                { label: { for: 'exampleMenuFormCheck', _: 'Example new checkbox' } },
                            ] } },
                            { div: { class: 'vstack gap-2', _: [
                                { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Sign in' } },
                                { a: { class: 'theme-secondary', href: '#', _: 'New around here? Sign up' } },
                                { a: { class: 'theme-secondary', href: '#', _: 'Forgot password?' } },
                            ] } },
                        ],
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function FormMenuExample() {
                    this.view(() => [
                        { [Menu]: {
                            show: true,
                            static: true,
                            style: { '--bs-menu-min-width': '300px' },
                            _: { form: {
                                class: 'd-flex flex-column gap-3 p-3',
                                _: [
                                    { label: { for: 'email', class: 'form-label', _: 'Email address' } },
                                    { input: { type: 'email', class: 'form-control', id: 'email' } },
                                    { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Sign in' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(FormMenuExample);
            `
        } },
    ]);
}

export default com(MenuContent);
