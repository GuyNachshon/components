'use client';
import {useState} from 'react';
import {Button, Select} from '@guynachshon/components';
export default function Controls(){const [count,setCount]=useState(0);return <><Button onClick={()=>setCount(count+1)}>Count {count}</Button><Select label="Status" options={[{value:'ready',label:'Ready'}]}/></>}
