import { YEARLY_DISCOUNT, YEARLY_DISCOUNT_LABEL, type Billing } from '../lib/pricing';
import './BillingToggle.css';

type Props = { value: Billing; onChange: (b: Billing) => void; note?: boolean };

/** Månedlig eller årlig betaling. Årlig giver YEARLY_DISCOUNT i rabat på abonnementerne. */
export function BillingToggle({ value, onChange, note = true }: Props) {
  return (
    <div className="bill">
      <span className="bill-label" id="bill-label">
        BILLING
      </span>
      <div className="bill-switch" role="radiogroup" aria-labelledby="bill-label">
        {(['monthly', 'yearly'] as const).map((b) => (
          <label key={b} className="bill-opt">
            <input type="radio" name="billing" value={b} checked={value === b} onChange={() => onChange(b)} />
            {b === 'monthly' ? 'Monthly' : 'Yearly'}
            {b === 'yearly' && <span className="bill-save">{YEARLY_DISCOUNT_LABEL}</span>}
          </label>
        ))}
      </div>
      {note && (
        <span className="bill-note">
          Pay for 12 months up front and save {Math.round(YEARLY_DISCOUNT * 100)}% on Advanced.
        </span>
      )}
    </div>
  );
}
