import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { p: { _: 'Toggler has no dedicated CSS variables or component styles. It toggles classes or other attributes on existing elements, so styling comes from the utility or component classes you choose to toggle.' } },
        { p: { _: 'The examples use Bootstrap utilities such as fg-danger, bg-subtle-info, bg-subtle-warning, bg-2, border, rounded, and p-3. Toggle a class instead of style because style is a refused attribute.' } },
    ]);
}

export default com(Css);
