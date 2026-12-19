'use client';
import { Card, CardHeader, CardContent } from '@guynachshon/components/Card';

export default function Example() {
  return (
    <Card>
      <CardHeader title="Weekly report" description="Everything your team shipped." />
      <CardContent>12 updates are ready to review.</CardContent>
    </Card>
  );
}
