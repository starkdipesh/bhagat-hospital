import React from 'react';
import { Phone } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';

interface ContactActionsProps {
  onOpenBooking?: () => void;
}

export const ContactActions: React.FC<ContactActionsProps> = () => {
  const { config } = useHospitalContent();
  return (
    <>
      <a
        className="emergency-float"
        href={config.contact.phoneHref}
        aria-label={`Call ${config.name}`}
      >
        <Phone aria-hidden="true" />
      </a>
    </>
  );
};
