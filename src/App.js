import logo from './logo.svg';
import './App.css';
import { useState, Fragment } from 'react';

const validateFloat = (v) => {
  if (/^-?\d*\.?\d*$/.test(v)) {
    return true;
  }
  return false;
}

const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    //useGrouping: false,
});

function InputFloat({value, setValue}) {
  return (
    <input type="text" value={value} onChange={e => {
      if (validateFloat(e.target.value)) setValue(e.target.value);
    }} />
  );
}

function genLinear(x1, y1, x2, y2, tickInterval, maxX, cb) {
//  (y-y1)/(y2-y1)=(x-x1)/(x2-x1)
//  y = y1 + (x - x1)(y2 - y1)/(x2 - x1)
  for (let currX = x1; 1;) {
    let currY = y1 + (currX-x1)*(y2-y1)/(x2-x1);
    cb(currX, currY);

    if (currX == maxX) {
      return;
    }

    let currMod = currX%tickInterval;
    let remain = tickInterval-currMod;
    currX+=remain;
    if (currX>maxX) {
      currX = maxX;
    }
  }
}

function App() {
  const [selectedPola, setSelectedPola] = useState('markupPersen');
  const [hargaModal1, setHargaModal1] = useState('10000');
  const [hargaModal2, setHargaModal2] = useState('2000000');
  const [hargaJual1, setHargaJual1] = useState('20000');
  const [hargaJual2, setHargaJual2] = useState('2500000');
  const [markupPersen1, setMarkupPersen1] = useState('100');
  const [markupPersen2, setMarkupPersen2] = useState('25');
  const [labaNetPersen1, setLabaNetPersen1] = useState('35');
  const [labaNetPersen2, setLabaNetPersen2] = useState('4');
  const [tickInterval, setTickInterval] = useState('100000');
  const [maxHargaModal, setMaxHargaModal] = useState('2000000');
  const [potonganPersen, setPotonganPersen] = useState('25');
  let [result, setResult] = useState('');

  let tmpRes = [];
  const genCb = (currModal, currY) => {
    let currJual;
    let markup;
    let markupPersen;
    let potongan;
    let setelahPotongan;
    let labaNet;
    let labaNetPersen;
    let potonganPersenF = parseFloat(potonganPersen);

    if (selectedPola == 'hargaJual') {
      currJual = currY;
      markup = currJual-currModal;
      markupPersen = markup*100/currModal;
      potongan = potonganPersenF*currJual/100;
      setelahPotongan = currJual-potongan;
      labaNet = setelahPotongan-currModal;
      labaNetPersen = labaNet*100/currModal;
    } else if (selectedPola == 'labaNetPersen') {
      labaNetPersen = currY;
      labaNet = labaNetPersen*currModal/100;
      setelahPotongan = labaNet+currModal;
      //currJual = setelahPotongan+potongan;
      //currJual = setelahPotongan+potonganPersenF*currJual/100;
      //currJual-potonganPersenF*currJual/100 = setelahPotongan;
      //(1-potonganPersenF/100)*currJual = setelahPotongan;
      //((100-potonganPersenF)/100)*currJual = setelahPotongan;
      currJual = setelahPotongan*100/(100-potonganPersenF);
      potongan = potonganPersenF*currJual/100;
      markup = currJual-currModal;
      markupPersen = markup*100/currModal;
    } else {
      markupPersen = currY;
      markup = currModal*markupPersen/100;
      currJual = currModal+markup;
      potongan = potonganPersenF*currJual/100;
      setelahPotongan = currJual-potongan;
      labaNet = setelahPotongan-currModal;
      labaNetPersen = labaNet*100/currModal;
    }

    tmpRes.push([
      formatter.format(currModal),
      formatter.format(currJual),
      formatter.format(markup),
      formatter.format(markupPersen), 
      formatter.format(potongan),
      formatter.format(labaNet),
      formatter.format(labaNetPersen),
    ]);
  };
  const handleOnClick = (e) => {
    console.log('onclick');
    tmpRes = [];
    let y1, y2;
    if (selectedPola == 'hargaJual') {
      y1 = hargaJual1;
      y2 = hargaJual2;
    } else if (selectedPola == 'labaNetPersen') {
      y1 = labaNetPersen1;
      y2 = labaNetPersen2;
    } else {
      y1 = markupPersen1;
      y2 = markupPersen2;
    }
    genLinear(parseFloat(hargaModal1), parseFloat(y1), parseFloat(hargaModal2), parseFloat(y2), parseFloat(tickInterval), parseFloat(maxHargaModal), genCb);
    let tbody = 
      tmpRes.map((el1, idx1) => (
        <Fragment>
          <tr>
            {
              el1.map((el2, idx2) => (
                <td>{el2}</td>
              ))
            }
          </tr>
        </Fragment>
      ));
    setResult((
      <table>
        <thead>
          <tr>
            <td>Modal</td>
            <td>Jual</td>
            <td>markup</td>
            <td>markup %</td>
            <td>potongan</td>
            <td>labaNet</td>
            <td>labaNet %</td>
          </tr>
        </thead>
        <tbody>
          {tbody}
        </tbody>
      </table>
    ));
  };

  let yView;
  if (selectedPola == 'hargaJual') {
    yView = (
      <Fragment>
        harga jual 1: <InputFloat value={hargaJual1} setValue={setHargaJual1} /><br />
        harga jual 2: <InputFloat value={hargaJual2} setValue={setHargaJual2} /><br />
      </Fragment>
    );
  } else if (selectedPola == 'labaNetPersen') {
    yView = (
      <Fragment>
        labaNetPersen1: <InputFloat value={labaNetPersen1} setValue={setLabaNetPersen1} /><br />
        labaNetPersen2: <InputFloat value={labaNetPersen2} setValue={setLabaNetPersen2} /><br />
      </Fragment>
    );
  } else {
    yView = (
      <Fragment>
        markupPersen1: <InputFloat value={markupPersen1} setValue={setMarkupPersen1} /><br />
        markupPersen2: <InputFloat value={markupPersen2} setValue={setMarkupPersen2} /><br />
      </Fragment>
    );
  }


  return (
    <div className="App">
      <br />
      <select value={selectedPola} onChange={e => setSelectedPola(e.target.value)}>
        <option value="markupPersen">markupPersen</option>
        <option value="labaNetPersen">labaNetPersen</option>
        <option value="hargaJual">hargaJual</option>
      </select><br/>
      harga modal 1: <InputFloat value={hargaModal1} setValue={setHargaModal1} /><br />
      harga modal 2: <InputFloat value={hargaModal2} setValue={setHargaModal2} /><br />
      {yView}
      potongan %: <InputFloat value={potonganPersen} setValue={setPotonganPersen} /><br />
      tick interval: <InputFloat value={tickInterval} setValue={setTickInterval} /><br />
      max harga modal: <InputFloat value={maxHargaModal} setValue={setMaxHargaModal} /><br />
      <input type="button" value="gen" onClick={handleOnClick} /><br />
      result:<br />
      { result }
    </div>
  );
}

export default App;
