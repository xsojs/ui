import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function OutlineButtons() {
    this.view(() => [
        { h3: { _: 'Outline buttons' } },
        { p: { _: 'The .btn classes are designed to be used with the <button> element. However, you can also use these classes on <a> or <input> elements (though some browsers may apply a slightly different rendering).' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: { mode: 'outline', theme: 'primary', _: 'Primary' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'secondary', _: 'Secondary' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'success', _: 'Success' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'danger', _: 'Danger' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'warning', _: 'Warning' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'info', _: 'Info' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'light', _: 'Light' } },
                { span: { _: ' ' }},
                { [Button]: { mode: 'outline', theme: 'dark', _: 'Dark' } },
            ],
            code: `
            import com from "@xso/com";
            
            import {Button} from "@xso/ui";
            
            function ButtonExample() { 
                this.view(() => [
                    { [Button]: { mode: 'outline', theme: 'primary', _: 'Primary' } },
                    { [Button]: { mode: 'outline', theme: 'secondary', _: 'Secondary' } },
                    { [Button]: { mode: 'outline', theme: 'success', _: 'Success' } },
                    { [Button]: { mode: 'outline', theme: 'danger', _: 'Danger' } },
                    { [Button]: { mode: 'outline', theme: 'warning', _: 'Warning' } },
                    { [Button]: { mode: 'outline', theme: 'info', _: 'Info' } },
                    { [Button]: { mode: 'outline', theme: 'light', _: 'Light' } },
                    { [Button]: { mode: 'outline', theme: 'dark', _: 'Dark' } },
                ]);
            }
            
            export default com(ButtonExample);
        `
        } },
    ]);
}

export default com(OutlineButtons);
