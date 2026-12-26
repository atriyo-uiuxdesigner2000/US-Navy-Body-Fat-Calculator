import React from 'react';

interface AdSlotProps {
  slotName: 'top' | 'below-result';
}

/**
 * AdSense Slot Wrapper (currently hidden for a clean pre-approval review).
 * After Google AdSense approval, replace `return null;` with the commented
 * fixed-height wrapper below so real AdSense units render with zero CLS.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ slotName }) => {
  void slotName;

  /*
  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotName}
      className="w-full min-h-[76px] sm:min-h-[90px] flex items-center justify-center overflow-hidden"
    >
      <ins
        className="adsbygoogle block w-full"
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slotName === 'top' ? 'TOP_SLOT_ID' : 'BELOW_RESULT_SLOT_ID'}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
  */

  return null;
};
