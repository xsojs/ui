import com from '@xso/com';

function NonVisible() {
    this.view(() => [
        { h3: { _: 'Non-visible elements' } },
        { p: { _: 'Target elements that are not visible are ignored and their corresponding links do not receive .active. A Scrollspy instance initialized inside a hidden wrapper ignores all targets until refresh is called after the wrapper becomes visible.' } },
        { p: { _: 'Call refresh on the instance when showing a hidden scrollspy container, such as after a tab or dialog becomes visible.' } },
        { pre: { _: { code: { _: [
            "const scrollElem = document.querySelector('#myTab [data-bs-spy=\"scroll\"]')",
            'bootstrap.ScrollSpy.getOrCreateInstance(scrollElem).refresh()',
        ].join('\n') } } } },
    ]);
}

export default com(NonVisible);
