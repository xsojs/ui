import com from '@xso/com';

const methods = [
    { name: 'close', description: 'Closes an alert by removing it from the DOM. Returns a promise that resolves once the alert is removed.' },
    { name: 'dispose', description: 'Destroys an element’s alert.' },
    { name: 'getInstance', description: 'Gets the alert instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the alert instance associated with a DOM element or creates a new one.' },
];

const events = [
    { name: 'close.bs.alert', description: 'Fires immediately when the close instance method is called.' },
    { name: 'closed.bs.alert', description: 'Fires when the alert has been closed and CSS transitions have completed.' },
];

function Usage() {
    this.view(() => [
        { h3: { _: 'JavaScript behavior' } },
        { h4: { _: 'Initialize' } },
        { p: { _: 'Initialize alerts with JavaScript when needed. For inline dismissal, data-bs-dismiss="alert" initializes the alert automatically.' } },
        { pre: { _: { code: { _: [
            "const alertList = document.querySelectorAll('.alert');",
            'const alerts = [...alertList].map(element => new bootstrap.Alert(element));',
        ].join('\n') } } } },
        { h4: { _: 'Via data attributes' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Attribute' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: { tr: { _: [
                { td: { _: { code: { _: 'data-bs-dismiss="alert"' } } } },
                { td: { _: 'On a close control, dismisses and removes the alert when activated.' } },
            ] } } } },
        ] } },
        { p: { _: 'Closing an alert removes it from the DOM. Listen for closed.bs.alert to restore focus if needed.' } },
        { h4: { _: 'Methods' } },
        { p: { _: 'Create an alert instance with the alert constructor, for example: ' } },
        { pre: { _: { code: { _: "const bsAlert = new bootstrap.Alert('#myAlert');" } } } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Method' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: methods.map(({ name, description }) => ({
                tr: { _: [
                    { td: { _: { code: { _: name } } } },
                    { td: { _: description } },
                ] }
            })) } },
        ] } },
        { h4: { _: 'Events' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Event' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: events.map(({ name, description }) => ({
                tr: { _: [
                    { td: { _: { code: { _: name } } } },
                    { td: { _: description } },
                ] }
            })) } },
        ] } },
    ]);
}

export default com(Usage);
