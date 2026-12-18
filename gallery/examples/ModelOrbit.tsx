"use client";
import { ModelOrbit } from '@guynachshon/components/ModelOrbit';
export default function Example() { return <ModelOrbit models={['Research','Writing','Review','Analysis'].map(name=>({name,logo:<span>{name[0]}</span>}))} />; }
