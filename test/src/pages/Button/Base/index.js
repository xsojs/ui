import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Base() {
    this.view(() => [
        { h3: { _: 'Base class' } },
        { p: { _: 'Buttons have a standard .btn class that sets up basic styles such as padding and content alignment, along with fallback visual styles for basic accessibility. Change this class to another button class to apply different visual styles for a specific button variant and theme.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: { _: 'Base class' } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { _: 'Base class' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'The .btn class is intended to be a starting point for your own custom button styles, while our provided button variants can be used alongside .theme-* classes or as a basis for your own custom styles.' } },
    ]);
}

export default com(Base);
