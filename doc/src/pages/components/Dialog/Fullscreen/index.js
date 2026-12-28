import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";
import {openDialogButton, dialogExample} from "../helpers";

function Fullscreen() {
    this.view(() => [
        { h3: { _: 'Fullscreen dialog' } },
        { p: { _: 'Set fullscreen to true to make the dialog cover the entire viewport. Set fullscreen to a breakpoint name such as "sm", "md", "lg", "xl", or "2xl" to make the dialog fullscreen only below that breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogFullscreen', 'Fullscreen dialog'),
                dialogExample({
                    id: 'dialogFullscreen',
                    title: 'Fullscreen dialog',
                    fullscreen: true,
                    body: { p: { _: 'This dialog covers the entire viewport.' } },
                    footer: [
                        { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                    ],
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function FullscreenDialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#fullscreenDialog',
                            _: 'Fullscreen dialog',
                        } },
                        { [Dialog]: {
                            id: 'fullscreenDialog',
                            fullscreen: true,
                            ariaLabelledBy: 'fullscreenDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'fullscreenDialogLabel', _: 'Fullscreen dialog' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'This dialog covers the entire viewport.' } } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(FullscreenDialogExample);
            `
        } },
        { p: { _: 'Responsive fullscreen uses Bootstrap classes such as .sm-down:dialog-fullscreen through .2xl-down:dialog-fullscreen. The component builds the matching class from fullscreen: "sm" through fullscreen: "2xl".' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogFullscreenLg', 'Fullscreen below lg'),
                dialogExample({
                    id: 'dialogFullscreenLg',
                    title: 'Fullscreen below lg',
                    fullscreen: 'lg',
                    body: { p: { _: [
                        'This dialog is fullscreen below the ',
                        { code: { _: 'lg' } },
                        ' breakpoint.',
                    ] } },
                    footer: [
                        { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                    ],
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function ResponsiveFullscreenDialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#fullscreenLgDialog',
                            _: 'Fullscreen below lg',
                        } },
                        { [Dialog]: {
                            id: 'fullscreenLgDialog',
                            fullscreen: 'lg',
                            ariaLabelledBy: 'fullscreenLgDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'fullscreenLgDialogLabel', _: 'Fullscreen below lg' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'This dialog is fullscreen below the lg breakpoint.' } } } },
                            ],
                        } },
                    ]);
                }

                export default com(ResponsiveFullscreenDialogExample);
            `
        } },
    ]);
}

export default com(Fullscreen);
