import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Checkbox, Field, ListGroup, Radio} from "@xso/ui";

function checkbox(extraLabel = {}) {
    return { [Field]: {
        label: { _: 'First checkbox', ...extraLabel },
        input: { [Checkbox]: {} },
    } };
}

function CheckboxesRadios() {
    this.view(() => [
        { h3: { _: 'Checkboxes and radios' } },
        { p: { _: 'Place Field with Checkbox or Radio inside ListGroup.Item. Field connects the label to the input and adds form-field spacing.' } },
        { h4: { _: 'Checkboxes' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: [
                    { [ListGroup.Item]: { _: { [Field]: { label: 'First checkbox', input: { [Checkbox]: {} } } } } },
                    { [ListGroup.Item]: { _: { [Field]: { label: 'Second checkbox', input: { [Checkbox]: {} } } } } },
                    { [ListGroup.Item]: { _: { [Field]: { label: 'Third checkbox', input: { [Checkbox]: {} } } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Checkbox, Field, ListGroup} from "@xso/ui";

                function ListGroupCheckboxesExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'First checkbox', input: { [Checkbox]: {} } },
                            } } },
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'Second checkbox', input: { [Checkbox]: {} } },
                            } } },
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'Third checkbox', input: { [Checkbox]: {} } },
                            } } },
                        ] } },
                    ]);
                }

                export default com(ListGroupCheckboxesExample);
            `
        } },
        { h4: { _: 'Radios' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: [
                    { [ListGroup.Item]: { _: { [Field]: { label: 'First radio', input: { [Radio]: { name: 'listGroupRadio', checked: true } } } } } },
                    { [ListGroup.Item]: { _: { [Field]: { label: 'Second radio', input: { [Radio]: { name: 'listGroupRadio' } } } } } },
                    { [ListGroup.Item]: { _: { [Field]: { label: 'Third radio', input: { [Radio]: { name: 'listGroupRadio' } } } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, ListGroup, Radio} from "@xso/ui";

                function ListGroupRadiosExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'First radio', input: { [Radio]: { name: 'listGroupRadio', checked: true } } },
                            } } },
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'Second radio', input: { [Radio]: { name: 'listGroupRadio' } } },
                            } } },
                            { [ListGroup.Item]: { _: {
                                [Field]: { label: 'Third radio', input: { [Radio]: { name: 'listGroupRadio' } } },
                            } } },
                        ] } },
                    ]);
                }

                export default com(ListGroupRadiosExample);
            `
        } },
        { h4: { _: 'Stretched link' } },
        { p: { _: 'Set class to stretched-link on the Field label to make the whole list group item clickable.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: [
                    { [ListGroup.Item]: { _: checkbox({ class: 'stretched-link' }) } },
                    { [ListGroup.Item]: { _: {
                        [Field]: {
                            label: { _: 'Second checkbox', class: 'stretched-link' },
                            input: { [Checkbox]: {} },
                        },
                    } } },
                    { [ListGroup.Item]: { _: {
                        [Field]: {
                            label: { _: 'Third checkbox', class: 'stretched-link' },
                            input: { [Checkbox]: {} },
                        },
                    } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Checkbox, Field, ListGroup} from "@xso/ui";

                function ListGroupStretchedLinkExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { _: {
                                [Field]: {
                                    label: { _: 'First checkbox', class: 'stretched-link' },
                                    input: { [Checkbox]: {} },
                                },
                            } } },
                            { [ListGroup.Item]: { _: {
                                [Field]: {
                                    label: { _: 'Second checkbox', class: 'stretched-link' },
                                    input: { [Checkbox]: {} },
                                },
                            } } },
                        ] } },
                    ]);
                }

                export default com(ListGroupStretchedLinkExample);
            `
        } },
    ]);
}

export default com(CheckboxesRadios);
