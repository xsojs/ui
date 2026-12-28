import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Drawer builds on the native dialog element and Bootstrap Drawer to show a hidden sidebar from a viewport edge. Drawer shares its base with Dialog and exposes Drawer.Header, Drawer.Title, Drawer.Body, and Drawer.Footer for structure.' } },
        { ul: { _: [
            { li: { _: 'Set placement to start, end, top, or bottom. Set fullscreen to true to cover the viewport.' } },
            { li: { _: 'Modal by default: opens with showModal(), a backdrop, scroll locking, and focus trapping. Set scroll to true and backdrop to false to open non-modally with show().' } },
            { li: { _: 'Set backdrop to "static" to prevent closing on outside clicks, or false to hide the backdrop. Set keyboard to false to disable Escape.' } },
            { li: { _: 'Set responsive to a breakpoint such as lg to keep Drawer inline above that breakpoint, or true for lg.' } },
            { li: { _: 'Use sheet for a bottom sheet, translucent for a blurred panel, instant to skip animations, and fitContent to make the height fit its content.' } },
            { li: { _: 'Only one drawer is shown at a time through data-attribute triggers. Swiping the header toward its placement edge also dismisses it on touch devices.' } },
            { li: { _: 'Open with Button using toggle: "drawer" and target, and close with Button or Button.Close using dismiss: "drawer".' } },
        ] } },
    ]);
}

export default com(HowItWorks);
