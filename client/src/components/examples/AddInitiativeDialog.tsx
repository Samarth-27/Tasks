import { useState } from 'react';
import { AddInitiativeDialog } from '../AddInitiativeDialog';
import { Button } from '@/components/ui/button';

export default function AddInitiativeDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>
        Open Add Initiative Dialog
      </Button>
      <AddInitiativeDialog
        open={open}
        onOpenChange={setOpen}
        quarter="q1-2024"
        onAdd={(initiative) => {
          console.log('Added initiative:', initiative);
          setOpen(false);
        }}
      />
    </div>
  );
}