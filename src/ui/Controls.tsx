import { BACKGROUNDS, GRAPHICS, TEXTS } from '../design/catalog';
import type { Picks } from '../types';

interface SlotRowProps<T extends string> {
  label: string;
  options: Array<{ id: T; label: string }>;
  active: T;
  onPick(id: T): void;
}

function SlotRow<T extends string>({ label, options, active, onPick }: SlotRowProps<T>) {
  return (
    <div className="slot">
      <span className="slotLabel">{label}</span>
      <div className="chips">
        {options.map((option) => (
          <button
            key={option.id}
            className={option.id === active ? 'chip active' : 'chip'}
            onClick={() => onPick(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface ControlsProps {
  picks: Picks;
  onChange(picks: Picks): void;
  onRandomise(): void;
  onOrder(): void;
}

export function Controls({ picks, onChange, onRandomise, onOrder }: ControlsProps) {
  return (
    <section className="controls" aria-label="Design controls">
      <SlotRow
        label="Text"
        options={Object.values(TEXTS)}
        active={picks.text}
        onPick={(id) => onChange({ ...picks, text: id })}
      />
      <SlotRow
        label="Ground"
        options={Object.values(BACKGROUNDS)}
        active={picks.background}
        onPick={(id) => onChange({ ...picks, background: id })}
      />
      <SlotRow
        label="Graphic"
        options={Object.values(GRAPHICS)}
        active={picks.graphic}
        onPick={(id) => onChange({ ...picks, graphic: id })}
      />
      <div className="actions">
        <button className="btn ghost" onClick={onRandomise}>
          Randomise
        </button>
        <button className="btn primary" onClick={onOrder}>
          Order
        </button>
      </div>
    </section>
  );
}
