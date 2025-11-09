import { useMemo } from 'react';
import { uniqueNamesGenerator, adjectives, colors, animals } from 'unique-names-generator';
import './App.css'
import { useEditorServer } from './hooks/useEditorServer';
import { DocumentCanvas } from './editor/DocumentCanvas';

function App() {
  const userName = useMemo(() => uniqueNamesGenerator({
    dictionaries: [adjectives, colors, animals],
    separator: '-',
    style: 'lowerCase'
  }), []);
  const {drawer, version, listener} = useEditorServer(userName);


  return (
    <>
    <h1>Editor</h1>
    <p>Your name: {userName}</p>
    <DocumentCanvas drawer={drawer} version={version} width={800} height={600} listener={listener} />  
    </>
  )
}

export default App
