import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Follow these practices when using Breadcrumb for navigation:' } },
        { ul: { _: [
            { li: { _: 'Breadcrumb renders role navigation with aria-label="breadcrumb" on the nav element.' } },
            { li: { _: 'Set active on the current Breadcrumb.Item to add aria-current="page".' } },
            { li: { _: 'Breadcrumb.Divider elements are hidden from assistive technology through CSS.' } },
        ] } },
    ]);
}

export default com(Accessibility);
