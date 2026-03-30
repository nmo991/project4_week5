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
      path:'/custompcs',
      element: <ViewPCs title='BUILD YOUR PC | Home' />
    },
    {
      path:'/createpc',
      element: <CreatePC title='BUILD YOUR PC | Create' />
    },
    {
      path: '/custompcs/:id',
      element: <PCDetails title='BUILD YOUR PC | View PC' />
    },
    {
      path: '/edit/:id',
      element: <EditPC title='BUILD YOUR PC | Edit' />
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