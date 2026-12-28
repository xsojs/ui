import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Use --bs-avatar-size, --bs-avatar-border-radius, --bs-avatar-border-width, --bs-avatar-border-color, --bs-avatar-bg, --bs-avatar-color, --bs-avatar-status-size, and --bs-avatar-stack-spacing to customize avatars.' } },
        { h4: { _: 'Sass maps' } },
        { p: { _: 'Avatar sizes are defined in the $avatar-sizes Sass map. Each size sets the avatar size and status size for xs, sm, default, lg, and xl.' } },
    ]);
}

export default com(Css);
