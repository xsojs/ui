import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H5, Image} from "@xso/ui";
import {placeholder} from "../helpers";

const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
const widths = [160, 320, 220, 380, 200, 300];
const backgrounds = ['#777', '#666', '#555', '#4c4c4c', '#444', '#333'];

function slides() {
    return labels.map((label, index) => ({
        [Carousel.Item]: {
            active: index === 0,
            style: { width: `${widths[index]}px` },
            _: [
                { [Image]: {
                    src: placeholder(widths[index], 200, label, backgrounds[index]),
                    alt: label,
                    width: widths[index],
                    height: 200,
                    block: true,
                    class: 'w-100 rounded-5',
                } },
            ],
        },
    }));
}

function VariableWidth() {
    this.view(() => [
        { h4: { _: 'Variable width' } },
        { p: { _: 'Set auto to true and size each Carousel.Item yourself. Snap points still land on every slide.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselVariable', auto: true, ends: 'stop', itemsGap: '1rem', _: [
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { [H5]: { class: 'mb-0', _: 'Mixed widths' } },
                        { div: { _: [
                            { [Carousel.Control]: { target: '#carouselVariable', direction: 'prev', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                            { [Carousel.Control]: { target: '#carouselVariable', direction: 'next', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                        ] } },
                    ] } },
                    { [Carousel.Inner]: { _: slides() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel, H5} from "@xso/ui";

                function CarouselVariableWidthExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselVariable', auto: true, ends: 'stop', itemsGap: '1rem', _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, style: { width: '160px' }, _: { img: { src: 'slide-1.jpg', alt: 'A', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { style: { width: '320px' }, _: { img: { src: 'slide-2.jpg', alt: 'B', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { style: { width: '220px' }, _: { img: { src: 'slide-3.jpg', alt: 'C', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselVariableWidthExample);
            `
        } },
    ]);
}

export default com(VariableWidth);
