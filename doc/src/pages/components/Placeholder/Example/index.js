import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Card, H5, Placeholder} from "@xso/ui";
import {imagePlaceholder} from "../helpers";

function Example() {
    const image = imagePlaceholder();
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Recreate a card component with placeholders to create a loading card. The dimensions and proportions match the loaded card.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-3 justify-content-around', _: [
                    { [Card]: { style: { width: '18rem' }, _: [
                        { [Card.Image]: { position: 'top', src: image, alt: 'Image cap' } },
                        { [Card.Body]: { _: [
                            { [H5]: { _: 'Card title' } },
                            { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Go somewhere' } },
                        ] } },
                    ] } },
                    { [Card]: { style: { width: '18rem' }, _: [
                        { [Placeholder]: { width: '100%', height: 180, class: 'card-img-top' } },
                        { [Card.Body]: { _: [
                            { [H5]: { class: 'placeholder-wave', _: { [Placeholder]: { class: 'col-6' } } } },
                            { p: { class: 'placeholder-wave', _: [
                                { [Placeholder]: { class: 'col-7' } },
                                { [Placeholder]: { class: 'col-4' } },
                                { [Placeholder]: { class: 'col-4' } },
                                { [Placeholder]: { class: 'col-6' } },
                                { [Placeholder]: { class: 'col-8' } },
                            ] } },
                            { [Placeholder]: { tag: 'a', class: 'btn-solid theme-primary col-6', disabled: true } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Card, H5, Placeholder} from "@xso/ui";

                function PlaceholderCardExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                            { [Card.Body]: { _: [
                                { [H5]: { _: 'Card title' } },
                                { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: 'Go somewhere' } },
                            ] } },
                        ] } },
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Placeholder]: { width: '100%', height: 180, class: 'card-img-top' } },
                            { [Card.Body]: { _: [
                                { [H5]: { class: 'placeholder-wave', _: { [Placeholder]: { class: 'col-6' } } } },
                                { p: { class: 'placeholder-wave', _: [
                                    { [Placeholder]: { class: 'col-7' } },
                                    { [Placeholder]: { class: 'col-4' } },
                                    { [Placeholder]: { class: 'col-4' } },
                                    { [Placeholder]: { class: 'col-6' } },
                                    { [Placeholder]: { class: 'col-8' } },
                                ] } },
                                { [Placeholder]: { tag: 'a', class: 'btn-solid theme-primary col-6', disabled: true } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(PlaceholderCardExample);
            `
        } },
    ]);
}

export default com(Example);
