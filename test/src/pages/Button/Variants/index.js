import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Bootstrap includes several button variants, each serving its own semantic purpose, with a few extras thrown in for more control.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: { theme: 'primary', _: 'Primary' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'secondary', _: 'Secondary' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'success', _: 'Success' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'danger', _: 'Danger' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'warning', _: 'Warning' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'info', _: 'Info' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'light', _: 'Light' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'dark', _: 'Dark' } },
                { span: { _: ' ' }},
                { [Button]: { theme: 'link', _: 'Link' } },
            ],
            code: `
                import com from "@xso/com";
                
                import {Button} from "@xso/ui";
                
                function ButtonExample() { 
                    this.view(() => [
                        { [Button]: { theme: 'primary', _: 'Primary' } },
                        { [Button]: { theme: 'secondary', _: 'Secondary' } },
                        { [Button]: { theme: 'success', _: 'Success' } },
                        { [Button]: { theme: 'danger', _: 'Danger' } },
                        { [Button]: { theme: 'warning', _: 'Warning' } },
                        { [Button]: { theme: 'info', _: 'Info' } },
                        { [Button]: { theme: 'light', _: 'Light' } },
                        { [Button]: { theme: 'dark', _: 'Dark' } },
                        { [Button]: { theme: 'link', _: 'Link' } },
                    ]);
                }
                
                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(Variants);
