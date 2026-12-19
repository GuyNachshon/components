'use client';
import { useState } from 'react';
import { BlurCrossfade } from '@guynachshon/components/BlurCrossfade';

const notes = ['First note', 'Second note', 'Third note'];

export default function Example() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setIndex((index + 1) % notes.length)}>
        Next
      </button>
      <BlurCrossfade id={index}>
        <p>{notes[index]}</p>
      </BlurCrossfade>
    </>
  );
}
