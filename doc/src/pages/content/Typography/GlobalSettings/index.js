import com from '@xso/com';

function GlobalSettings() {
    this.view(() => [
        { h3: { _: 'Global settings' } },
        { p: { _: 'Bootstrap sets base typography and link styles globally. XSO components inherit these settings, and you can override them with utility classes or CSS variables.' } },
        { ul: { _: [
            { li: { _: 'Uses a native font stack that selects the best font-family for each operating system.' } },
            { li: { _: 'Uses the browser root font-size so visitors can customize their default text size.' } },
            { li: { _: 'Applies typography variables to the body and sets the default link color.' } },
        ] } },
        { p: { _: 'Set --body-font-size in rem when customizing the global type scale.' } },
    ]);
}

export default com(GlobalSettings);
