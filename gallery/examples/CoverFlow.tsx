"use client";
import { CoverFlow } from '@guynachshon/components/CoverFlow';

export default function Example() {
  return (<CoverFlow items={['Field notes', 'Collected works', 'New perspectives'].map((title, i) => ({id: i, title, cover: <div style={{height: '100%', background: ['#d2dfd5', '#e8d7bd', '#cbdbe8'][i], padding: 24}}>{title}</div>}))} itemWidth={160} itemHeight={210} />);
}
