"use client";
import { ModelWheel } from '@guynachshon/components/ModelWheel';
export default function Example() { return <ModelWheel models={['Research','Writing','Review','Analysis','Planning','Design','Testing'].map(name=>({name,viewBox:'0 0 24 24',color:'#568467',d:'M12 2 22 12 12 22 2 12Z'}))} />; }
