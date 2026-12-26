import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";

function Dismiss() {
    this.view(() => [
        { h3: { _: 'Dismiss' } },
        { p: { _: 'Set dismissible to true to add a close button with data-bs-dismiss="alert". The Alert component positions the button with ms-auto and uses the Bootstrap alert plugin to remove the alert.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    theme: 'warning',
                    dismissible: true,
                    _: { p: { _: 'Something’s wrong, check the fields below and try again.' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function DismissibleAlertExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'warning',
                            dismissible: true,
                            _: { p: { _: 'Something’s wrong, check the fields below and try again.' } },
                        } },
                    ]);
                }

                export default com(DismissibleAlertExample);
            `
        } },
        { p: { _: 'Alert fades out before removal. Set instant to true to add .alert-instant and remove it immediately without a transition.' } },
        { p: { _: 'When an alert is dismissed, it is removed from the page. Listen for the closed.bs.alert event to move focus to an appropriate element if needed.' } },
    ]);
}

export default com(Dismiss);
