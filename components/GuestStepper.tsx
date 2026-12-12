type GuestStepperProps = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

const buttonClass =
  "flex h-8 w-8 items-center justify-center rounded-full border border-line text-lg leading-none text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-30";

export const GuestStepper = ({ value, min, max, onChange }: GuestStepperProps) => (
  <div className="flex items-center justify-between gap-4">
    <div>
      <p className="text-sm font-medium text-ink">Huéspedes</p>
      <p className="text-xs text-muted">
        Mínimo {min}, máximo {max}
      </p>
    </div>
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Quitar un huésped"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={buttonClass}
      >
        −
      </button>
      <span aria-live="polite" className="w-4 text-center text-sm font-medium">
        {value}
      </span>
      <button
        type="button"
        aria-label="Añadir un huésped"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={buttonClass}
      >
        +
      </button>
    </div>
  </div>
);
