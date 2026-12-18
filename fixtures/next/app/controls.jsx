'use client';
import {useState} from 'react';
import {Button, Select, FileUpload, CommandMenu, PromptComposer} from '@guynachshon/components';
export default function Controls(){const [count,setCount]=useState(0);const [value,setValue]=useState('');const [open,setOpen]=useState(false);return <><Button onClick={()=>setCount(count+1)}>Count {count}</Button><Select label="Status" options={[{value:'ready',label:'Ready'}]}/><FileUpload files={[]} onFiles={()=>{}}/><PromptComposer value={value} onValueChange={setValue} onSend={()=>setValue('')}/><Button onClick={()=>setOpen(true)}>Commands</Button><CommandMenu open={open} onOpenChange={setOpen} items={[]}/></>}
