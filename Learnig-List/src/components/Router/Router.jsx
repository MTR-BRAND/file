import React from 'react'
import {createBrowserRouter} from 'react-router-dom'
import MainLayout from '../Layout/MainLayout'
import { RouterProvider } from 'react-router'
import Home from '../Page/Home/Home'
import SkillAdd from '../Page/SkillAdd/SkillAdd'
import SelfDocs from '../Page/Self_Doc\'s/SelfDocs'
function Router() {
    const router = createBrowserRouter([
        {
            path : '/',
            Component : MainLayout,
            children : [
                {
                    index : true,
                    Component : Home
                },
                {
                    path : "add",
                    Component : SkillAdd
                },
                                {
                    path : "/:id",
                    Component : SelfDocs,
                    loader : ()=> fetch('http://localhost:3000/topiclist')
                },
                {
                    path : "selfdocs/:id",
                    element : <p>upcoming component</p>
                },
                {
                    path : "*",
                    element : <p>error</p>
                }
            ]
        }
    ])
  return (
    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default Router