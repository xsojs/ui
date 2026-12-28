import com from "@xso/com";

const Icon = com(function Icon(props) {
  const { key, role, size = 16, ariaLabel, overflow = false, _ } = props;
  const className = props.class ? `bi ${props.class}` : 'bi';
  const extraProps = {'aria-hidden': 'true'};
  if (ariaLabel) {
    extraProps['aria-label'] = ariaLabel;
  }
  if (role) {
    extraProps['role'] = role;
  }
  if (overflow) {
    extraProps['data-bs-overflow-icon'] = true;
  }
  this.view(()=> [
    { svg: {
      class: className,
      ...extraProps,
      viewBox: '0 0 '+ size +' '+ size,
      width: size,
      height: size,
      fill: 'currentColor',
      _: (key ? { use: { href: '#' + key } } : _),
    } }
  ]);
});

export default Icon;
