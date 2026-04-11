const validateFloat = (v) => {
  if (/^-?\d*\.?\d*$/.test(v)) {
    return true;
  }
  return false;
}

export const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    //useGrouping: false,
});

export function InputFloat({value, setValue}) {
  return (
    <input type="text" value={value} onChange={e => {
      if (validateFloat(e.target.value)) setValue(e.target.value);
    }} />
  );
}

