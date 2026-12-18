import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button, TextField, Badge, ActivityTimeline, SourceList} from '@guynachshon/components';
import {Card} from '@guynachshon/components/Card';
function App(){const [count,setCount]=useState(0);return <Card><Badge>React consumer</Badge><TextField label="Project" /><Button onClick={()=>setCount(count+1)}>Count {count}</Button><ActivityTimeline events={[{id:"ready",title:"Ready",status:"success"}]}/><SourceList sources={[{id:"docs",title:"Documentation",href:"https://react.dev/"}]}/></Card>}
createRoot(document.getElementById('root')).render(<App/>);
