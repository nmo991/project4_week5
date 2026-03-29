import React from 'react'
import { useRoutes } from 'react-router-dom'
import Navigation from './components/Navigation'
import ViewPCs from './pages/ViewPCs'
import EditPC from './pages/EditPC'
import CreatePC from './pages/CreatePC'
import PCDetails from './pages/PCDetails'
import './App.css'

const App = () => {
  let element = useRoutes([
    {
      path: '/',
      element: <CreatePC title='BOLT BUCKET | Customize' />
    },
    {
      path:'/custompcs',
      element: <ViewPCs title='BOLT BUCKET | Custom PCs' />
    },
    {
      path: '/custompcs/:id',
      element: <PCDetails title='BOLT BUCKET | View' />
    },
    {
      path: '/edit/:id',
      element: <EditPC title='BOLT BUCKET | Edit' />
    }
  ])

  return (
    <div className='app'>

      <Navigation />

      { element }

    </div>
  )
}

export default App