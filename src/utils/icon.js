function icon(name, size = 16) {
  return { svg: {
    class: 'bi',
    viewBox: '0 0 '+ size +' '+ size,
    width: size,
    height: size,
    fill: 'currentColor',
    'aria-hidden': 'true',
    _: { use: { href: '#' + name } },
  } };
}

export default icon;
