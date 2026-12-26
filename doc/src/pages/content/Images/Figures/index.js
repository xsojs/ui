import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Figure} from "@xso/ui";
import {placeholder} from "../placeholder.js";

function Figures() {
    this.view(() => [
        { h3: { _: 'Figures' } },
        { p: { _: 'Use Figure with Figure.Image and Figure.Caption to display an image with a caption. The .figure component is a flex container, so set align to end for reverse alignment.' } },
        { [ExampleBlock]: {
            example: [
                { [Figure]: { _: [
                    { [Figure.Image]: {
                        src: placeholder(400, 300),
                        alt: 'Placeholder image',
                        fluid: true,
                        rounded: 3,
                    } },
                    { [Figure.Caption]: { _: 'A caption for the above image.' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Figure} from "@xso/ui";

                function FigureExample() {
                    this.view(() => [
                        { [Figure]: { _: [
                            { [Figure.Image]: {
                                src: 'image.svg',
                                alt: 'Placeholder image',
                                fluid: true,
                                rounded: 3,
                            } },
                            { [Figure.Caption]: { _: 'A caption for the above image.' } },
                        ] } },
                    ]);
                }

                export default com(FigureExample);
            `
        } },
        { p: { _: 'Set align to end to move the caption to the end of the figure.' } },
        { [ExampleBlock]: {
            example: [
                { [Figure]: { align: 'end', _: [
                    { [Figure.Image]: {
                        src: placeholder(400, 300),
                        alt: 'Placeholder image',
                        fluid: true,
                        rounded: 3,
                    } },
                    { [Figure.Caption]: { _: 'A caption for the above image.' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Figure} from "@xso/ui";

                function FigureExample() {
                    this.view(() => [
                        { [Figure]: { align: 'end', _: [
                            { [Figure.Image]: {
                                src: 'image.svg',
                                alt: 'Placeholder image',
                                fluid: true,
                                rounded: 3,
                            } },
                            { [Figure.Caption]: { _: 'A caption for the above image.' } },
                        ] } },
                    ]);
                }

                export default com(FigureExample);
            `
        } },
    ]);
}

export default com(Figures);
