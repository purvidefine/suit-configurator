const trouserOptions = {
  hemWidth: {
    label: 'Hem Width',
    options: [
      { id: 'narrow', label: 'Narrow' },
      { id: 'medium', label: 'Medium' },
      { id: 'wide', label: 'Wide' },
    ],
    default: 'medium',
  },
  turnUp: {
    label: 'Turn-Up',
    options: [
      { id: 'none', label: 'None' },
      { id: '3cm', label: '3 cm' },
      { id: '4cm', label: '4 cm' },
    ],
    default: 'none',
  },
  tailoredWaistband: {
    label: 'Tailored Waistband',
    options: [
      { id: 'elegant-white', label: 'Elegant White' },
      { id: 'standard', label: 'Standard' },
    ],
    default: 'elegant-white',
  },
  trousersPleats: {
    label: 'Trousers Pleats',
    options: [
      { id: 'none', label: 'None' },
      { id: 'one', label: 'One' },
      { id: 'two', label: 'Two' },
    ],
    default: 'one',
  },
  belt: {
    label: 'Belt',
    options: [
      { id: 'belt-loops', label: 'With Belt Loops' },
      { id: 'side-adjusters', label: 'Side Adjusters' },
    ],
    default: 'belt-loops',
  },
  backPockets: {
    label: 'Back Pockets',
    options: [
      { id: 'with', label: 'With Pockets' },
      { id: 'without', label: 'Without Pockets' },
    ],
    default: 'with',
  },
  coinPocket: {
    label: 'Coin Pocket',
    options: [
      { id: 'with', label: 'With Pocket' },
      { id: 'without', label: 'Without Pocket' },
    ],
    default: 'without',
  },
  suspenderButtons: {
    label: 'Suspender Buttons',
    options: [
      { id: 'with', label: 'With Buttons' },
      { id: 'without', label: 'Without Buttons' },
    ],
    default: 'without',
  },
  flyFront: {
    label: 'Fly Front',
    options: [
      { id: 'zipper', label: 'Zipper' },
      { id: 'button', label: 'Button' },
    ],
    default: 'zipper',
  },
};

export default trouserOptions;
