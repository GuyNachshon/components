import { useState } from 'react';
import { DataTable, type DataTableRow } from '@guynachshon/components/DataTable';
export default function Example() {
  const [rows, setRows] = useState<DataTableRow[]>([
    { id: 'brief', name: 'Project brief', status: 'Ready', hours: 2 },
    { id: 'review', name: 'Review draft', status: 'In review', hours: 4 },
  ]);
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <DataTable
        title="Project work"
        rows={rows}
        columns={[
          { key: 'name', label: 'Task', type: 'title', width: '45%' },
          { key: 'status', label: 'Status', type: 'tag', options: ['Ready', 'In review', 'Done'] },
          { key: 'hours', label: 'Hours', type: 'number' },
        ]}
        tagTones={{ Ready: 'blue', 'In review': 'amber', Done: 'green' }}
        onRowsChange={setRows}
        onSelectionChange={setSelected}
      />
      <output aria-live="polite">
        {rows.length} rows · {selected.length} selected
      </output>
      <button
        onClick={() => setRows((current) => current.map((row) => ({ ...row, status: 'Done' })))}
      >
        Mark all done
      </button>
    </div>
  );
}
