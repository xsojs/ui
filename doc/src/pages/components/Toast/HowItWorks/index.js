import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Toast renders .toast and initializes a Bootstrap Toast instance, with Toast.Header, Toast.Body, and Toast.Container subcomponents for structure and placement. Toasts are flexbox-based, translucent, and themed with color utilities.' } },
        { ul: { _: [
            { li: { _: 'Toasts are opt-in. Set show to true to show a toast when it mounts, or toggle show in application state to show and hide it.' } },
            { li: { _: 'Toasts automatically hide by default. Set autohide to false to keep a toast visible, and set delay in milliseconds to change the timeout.' } },
            { li: { _: 'Use Button.Close with dismiss set to "toast", or Button with dismiss: "toast", to dismiss a toast.' } },
            { li: { _: 'Set theme to a theme color for a colored toast, dark to use data-bs-theme="dark", translucent for a blurred translucent background, and instant to skip the fade transition.' } },
            { li: { _: 'Toast defaults role to "alert", ariaLive to "assertive", and ariaAtomic to true. Adjust these props for polite or status messages.' } },
            { li: { _: 'Wrap toasts in Toast.Container to stack them with spacing and position them with utilities such as position-fixed bottom-0 end-0 p-3.' } },
            { li: { _: 'Toast initializes through JavaScript and has no show trigger data attribute. Only dismissal uses data-bs-dismiss="toast".' } },
        ] } },
    ]);
}

export default com(HowItWorks);
