"use client";
import { LogoCluster } from '@guynachshon/components/LogoCluster';
export default function Example() { return <LogoCluster mark={<span>OZ</span>} logos={['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(name => ({name, logo: <span>{name}</span>}))} />; }
