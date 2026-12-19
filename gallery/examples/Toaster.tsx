import { Toaster, toast } from '@guynachshon/components/Toaster';
import { Button } from '@guynachshon/components/Button';
export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <Toaster inline position="top-center" />
      <Button
        onClick={() =>
          toast.success('Draft saved', { description: 'Q3 Board Report · all changes kept' })
        }
      >
        Save draft
      </Button>
      <Button
        onClick={() =>
          toast('File moved to trash', {
            description: 'Budget-2027.xlsx',
            action: { label: 'Undo', onClick: () => toast.success('File restored') },
          })
        }
      >
        Delete file
      </Button>
    </div>
  );
}
