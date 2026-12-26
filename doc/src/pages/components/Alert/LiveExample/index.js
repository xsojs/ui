import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert, Button} from "@xso/ui";

function LiveExample() {
    const show = this.state(false);
    this.view(() => [
        { h3: { _: 'Live example' } },
        { p: { _: 'Use state to show an Alert and hide it again when it is dismissed.' } },
        { [ExampleBlock]: {
            example: [
                show.val ? { [Alert]: {
                    theme: 'success',
                    dismissible: true,
                    onClose: () => show.$val = false,
                    _: { p: { _: 'Nice, you triggered this alert message!' } },
                } } : null,
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    onClick: () => show.$val = true,
                    _: 'Show live alert',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert, Button} from "@xso/ui";

                function LiveAlertExample() {
                    const show = this.state(false);
                    this.view(() => [
                        show.val ? { [Alert]: {
                            theme: 'success',
                            dismissible: true,
                            onClose: () => show.$val = false,
                            _: { p: { _: 'Nice, you triggered this alert message!' } },
                        } } : null,
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            onClick: () => show.$val = true,
                            _: 'Show live alert',
                        } },
                    ]);
                }

                export default com(LiveAlertExample);
            `
        } },
    ]);
}

export default com(LiveExample);
