import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Spinners indicate loading visually. Provide a clear status label for assistive technology users and handle loading updates in your application.' } },
        { ul: { _: [
            { li: { _: 'Spinner defaults role to "status" and renders a visually hidden "Loading…" label. Use the label prop to customize that text.' } },
            { li: { _: 'For decorative spinners inside Badge, Button, or alongside visible loading text, set ariaHidden to true to avoid duplicate announcements, and keep a separate element with role="status".' } },
            { li: { _: 'Spinners are CSS-only. Use application JavaScript to toggle loading visibility and update loading state for assistive technologies.' } },
            { li: { _: 'Bootstrap slows spinner animations when prefers-reduced-motion is set.' } },
            { li: { _: 'Color is visual only. Make sure loading meaning is clear from status text and context.' } },
            { li: { _: 'Wrap custom SVG spinners in a status element with a visually hidden label, as shown in the custom spinner example.' } },
        ] } },
    ]);
}

export default com(Accessibility);
