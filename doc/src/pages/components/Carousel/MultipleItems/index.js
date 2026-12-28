import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H5} from "@xso/ui";
import {imageSlides} from "../helpers";

function MultipleItems() {
    this.view(() => [
        { h4: { _: 'Multiple items' } },
        { p: { _: 'Set items and itemsGap to show several slides at once. Use ends stop to hard-stop at the first and last slide.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselMultiple', items: 3, itemsGap: '1rem', ends: 'stop', _: [
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { [H5]: { class: 'mb-0', _: 'Three at a time' } },
                        { div: { _: [
                            { [Carousel.Control]: { target: '#carouselMultiple', direction: 'prev', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                            { [Carousel.Control]: { target: '#carouselMultiple', direction: 'next', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                        ] } },
                    ] } },
                    { [Carousel.Inner]: { _: imageSlides(['1','2','3','4','5','6','7'], {
                        width: 260,
                        height: 200,
                        imageClass: 'w-100 rounded-5',
                    }) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel, H5} from "@xso/ui";

                function CarouselMultipleItemsExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselMultiple', items: 3, itemsGap: '1rem', ends: 'stop', _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: '1', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: '2', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: '3', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselMultipleItemsExample);
            `
        } },
    ]);
}

export default com(MultipleItems);
