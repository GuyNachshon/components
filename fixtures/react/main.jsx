import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button, TextField, Badge, AgentHandoff, AgentActivityLog, AgentTransferRequest, AssumptionReview} from '@guynachshon/components';
import {Card} from '@guynachshon/components/Card';
function App(){const [count,setCount]=useState(0);return <Card><Badge>React consumer</Badge><TextField label="Project" /><Button onClick={()=>setCount(count+1)}>Count {count}</Button><AgentTransferRequest handoffId="test" from="Researcher" to="Writer" reason="Review" context={[]} status="pending"/><AgentHandoff agents={[{id:"research",name:"Researcher"},{id:"writer",name:"Writer"}]} tasks={[]} handoffs={[]}/><AgentActivityLog entries={[]}/><AssumptionReview assumptions={[]}/></Card>}
createRoot(document.getElementById('root')).render(<App/>);
