import { useMemo, useState } from 'react';
import { BACKGROUNDS, GRAPHICS, TEXTS } from '../design/catalog';
import { downloadPrintPng, printDataUrl } from '../design/print';
import { buildOrder, type OrderRecord } from './order';
import type { Picks, ShirtSize } from '../types';

const SIZES: ShirtSize[] = ['S', 'M', 'L', 'XL'];

interface OrderPanelProps {
  picks: Picks;
  onClose(): void;
  onToast(message: string): void;
}

export function OrderPanel({ picks, onClose, onToast }: OrderPanelProps) {
  const [size, setSize] = useState<ShirtSize>('M');
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const preview = useMemo(() => printDataUrl(picks, 420), [picks]);

  const generate = () => {
    setOrder(buildOrder(picks, size));
    onToast('Order dossier typed up. No cash involved.');
  };

  const copyJson = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(order, null, 2));
      onToast('Order JSON copied.');
    } catch {
      onToast('Clipboard refused. Select the JSON manually.');
    }
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Order summary">
      <div className="sheet">
        <div className="sheetHead">
          <h2>Order desk</h2>
          <button className="iconBtn" onClick={onClose} aria-label="Close order panel">
            ×
          </button>
        </div>
        <div className="orderBody">
          <img className="preview" src={preview} alt="Shirt print preview" />
          <dl className="spec">
            <div>
              <dt>Text</dt>
              <dd>{TEXTS[picks.text].label}</dd>
            </div>
            <div>
              <dt>Background</dt>
              <dd>{BACKGROUNDS[picks.background].label}</dd>
            </div>
            <div>
              <dt>Graphic</dt>
              <dd>{GRAPHICS[picks.graphic].label}</dd>
            </div>
          </dl>
          <div className="sizeRow">
            {SIZES.map((option) => (
              <button key={option} className={option === size ? 'chip active' : 'chip'} onClick={() => setSize(option)}>
                {option}
              </button>
            ))}
          </div>
          <div className="actions">
            <button
              className="btn ghost"
              onClick={() => {
                downloadPrintPng(picks, 2048);
                onToast('PNG headed to your downloads.');
              }}
            >
              Download print PNG
            </button>
            <button className="btn primary" onClick={generate}>
              {order ? 'Re-generate JSON' : 'Generate order JSON'}
            </button>
          </div>
          {order && (
            <div className="jsonBlock">
              <pre>{JSON.stringify(order, null, 2)}</pre>
              <button className="btn ghost" onClick={() => void copyJson()}>
                Copy JSON
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
