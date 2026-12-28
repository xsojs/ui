import com from '@xso/com';

function Overlays() {
    this.view(() => [
        { h3: { _: 'Overlays' } },
        { p: { _: 'Modal drawers render in the browser’s top layer. Place overlays inside the drawer so they stay visible above its backdrop.' } },
        { ul: { _: [
            { li: { _: 'Place toast containers and toasts inside the drawer. Increasing the toast z-index cannot bring a page-level toast above the top layer.' } },
            { li: { _: 'Tooltips and popovers use the open drawer as their container by default. If you set a custom container, choose an element inside the drawer.' } },
            { li: { _: 'Menus placed inside Drawer.Body scroll with its content because Drawer.Body contains positioned overlays.' } },
        ] } },
    ]);
}

export default com(Overlays);
