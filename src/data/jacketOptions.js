const jacketOptions = {
  model: {
    label: 'Model',
    options: [
      { id: 'two-buttons', label: 'Two Buttons' },
      { id: 'two-buttons-wide', label: 'Two Buttons Wide Lapels' },
      { id: 'three-buttons', label: 'Three Buttons' },
      { id: 'double-breasted', label: 'Double-Breasted' },
      { id: 'pointed-lapel', label: 'Two Buttons Pointed Lapel' },
      { id: 'wide-pointed', label: 'Two Buttons Wide Pointed Lapels' },
    ],
    default: 'two-buttons',
  },
  jacketPockets: {
    label: 'Jacket Pockets',
    options: [
      { id: 'flap', label: 'Flap Pockets' },
      { id: 'patch', label: 'Patch Pockets' },
      { id: 'jetted', label: 'Jetted Pockets' },
    ],
    default: 'flap',
  },
  sleeveButtons: {
    label: 'Sleeve Buttons',
    options: [
      { id: 'three', label: 'Three Buttons' },
      { id: 'four', label: 'Four Buttons' },
    ],
    default: 'four',
  },
  jacketVents: {
    label: 'Jacket Vents',
    options: [
      { id: 'single', label: 'Single' },
      { id: 'double', label: 'Double' },
      { id: 'no-vent', label: 'No Vent' },
    ],
    default: 'double',
  },
  shoulderStyle: {
    label: 'Shoulder Style',
    options: [
      { id: 'a-camicia', label: '"A Camicia"' },
      { id: 'structured', label: 'Structured' },
    ],
    default: 'a-camicia',
  },
  buttons: {
    label: 'Buttons',
    options: [
      { id: 'horn-havana', label: 'Horn-Style Havana' },
      { id: 'horn-dark', label: 'Horn-Style Dark' },
      { id: 'horn-light', label: 'Horn-Style Light' },
    ],
    default: 'horn-havana',
  },
  liningConstruction: {
    label: 'Lining Construction',
    options: [
      { id: 'lined', label: 'Lined' },
      { id: 'half-lined', label: 'Half-Lined' },
      { id: 'unlined', label: 'Unlined' },
    ],
    default: 'lined',
  },
  lining: {
    label: 'Lining',
    options: [
      { id: 'beige', label: 'Beige' },
      { id: 'navy', label: 'Navy' },
      { id: 'burgundy', label: 'Burgundy' },
    ],
    default: 'beige',
  },
  stitching: {
    label: 'Stitching',
    options: [
      { id: 'no', label: 'No' },
      { id: 'yes', label: 'Yes' },
    ],
    default: 'no',
  },
};

export default jacketOptions;
