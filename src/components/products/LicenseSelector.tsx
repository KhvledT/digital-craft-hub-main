import { motion } from 'framer-motion';
import { Check, Shield, Building, Crown } from 'lucide-react';
import { License, LicenseType } from '@/types';
import { cn } from '@/lib/utils';

interface LicenseSelectorProps {
  licenses: License[];
  selectedLicense: License;
  onSelect: (license: License) => void;
}

const licenseIcons: Record<LicenseType, typeof Shield> = {
  personal: Shield,
  commercial: Building,
  extended: Crown,
};

export function LicenseSelector({ licenses, selectedLicense, onSelect }: LicenseSelectorProps) {
  return (
    <div className="space-y-3" role="radiogroup" aria-label="Select license type">
      {licenses.map((license) => {
        const Icon = licenseIcons[license.type];
        const isSelected = selectedLicense.type === license.type;

        return (
          <motion.button
            key={license.type}
            onClick={() => onSelect(license)}
            className={cn(
              'w-full rounded-xl border-2 p-4 text-left transition-all duration-200',
              isSelected
                ? 'border-primary bg-primary/5 shadow-glow'
                : 'border-border hover:border-primary/30 hover:bg-muted/50'
            )}
            whileTap={{ scale: 0.98 }}
            role="radio"
            aria-checked={isSelected}
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors',
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{license.name}</h4>
                    <p className="text-sm text-muted-foreground">{license.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold">${license.price}</span>
                  </div>
                </div>

                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {license.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                  isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                )}
              >
                {isSelected && <Check className="h-4 w-4 text-primary-foreground" />}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
