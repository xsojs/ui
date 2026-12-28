import com from '@xso/com';

function Usage() {
    this.view(() => [
        { h3: { _: 'Usage' } },
        { h4: { _: 'Via data attributes' } },
        { p: { _: 'Carousel maps props to Bootstrap data attributes and initializes the carousel instance automatically. Controls and indicators use data-bs-slide, data-bs-slide-to, and data-bs-target.' } },
        { ul: { _: [
            { li: { _: 'Carousel props: autoplay, ends, interval, keyboard, pause, dark, theme, fade, overlay, auto, center, items, itemsGap, and itemsPeek.' } },
            { li: { _: 'Carousel.Item props: active, interval, and style.' } },
            { li: { _: 'Carousel.Control props: direction prev or next, target, and label.' } },
            { li: { _: 'Carousel.Indicators props: count, target, and active.' } },
            { li: { _: 'Carousel.PlayPause props: target, pauseLabel, and playLabel.' } },
        ] } },
        { h4: { _: 'JavaScript options' } },
        { p: { _: 'The component uses an XSO ref and changes to create or refresh the Bootstrap Carousel instance with options: autoplay (boolean), ends (loop, wrap, stop), interval (number), keyboard (boolean), and pause (hover or false).' } },
        { h4: { _: 'Methods and events' } },
        { p: { _: 'Bootstrap Carousel events are fired at the carousel element. Listen for slide.bs.carousel and slid.bs.carousel to react to slide changes.' } },
        { pre: { _: { code: { _: [
            "const myCarousel = document.getElementById('myCarousel')",
            "myCarousel.addEventListener('slide.bs.carousel', event => {",
            '  console.log(event.direction, event.from, event.to)',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
