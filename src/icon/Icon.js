import com from "@xso/com";

const Icon = com(function Icon(props) {
  const { key, role, size = 16, ariaLabel, overflow = false, fill = 'currentColor', stroke = null, strokeWidth = null, strokeLinecap = null, strokeLinejoin = null, _ } = props;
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
  const svgProps = {
    class: className,
    ...extraProps,
    viewBox: '0 0 '+ size +' '+ size,
    width: size,
    height: size,
    fill,
  };
  if (stroke !== null && stroke !== undefined) {
    svgProps.stroke = stroke;
  }
  if (strokeWidth !== null && strokeWidth !== undefined) {
    svgProps['stroke-width'] = strokeWidth;
  }
  if (strokeLinecap !== null && strokeLinecap !== undefined) {
    svgProps['stroke-linecap'] = strokeLinecap;
  }
  if (strokeLinejoin !== null && strokeLinejoin !== undefined) {
    svgProps['stroke-linejoin'] = strokeLinejoin;
  }
  this.view(()=> [
    { svg: {
      ...svgProps,
      _: (key ? { use: { href: '#' + key } } : _),
    } }
  ]);
});

export default Icon;
