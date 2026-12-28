import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Dialog uses the browser’s native dialog element with showModal() and show(). The XSO component initializes a Bootstrap Dialog instance with options and exposes Dialog.Header, Dialog.Title, Dialog.Body, and Dialog.Footer for structure.' } },
        { ul: { _: [
            { li: { _: 'Modal by default. Set modal to false to open inline with show() instead of showModal().' } },
            { li: { _: 'Set backdrop to "static" to prevent closing on outside clicks, or false to hide the backdrop.' } },
            { li: { _: 'Set keyboard to false to prevent Escape from closing the dialog.' } },
            { li: { _: 'Native modal behavior includes focus trapping, focus return, backdrop rendering, and accessibility semantics.' } },
            { li: { _: 'Open dialogs with Button using toggle: "dialog" and target, and close them with Button or Button.Close using dismiss: "dialog".' } },
            { li: { _: 'Modal dialogs render in the top layer. Place overlays such as Menu inside the dialog so they remain visible.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
