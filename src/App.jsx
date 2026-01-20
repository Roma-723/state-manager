import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './layout/layout'
import MobixAsync from './pages/mobix/mobixAsync';
import MobixSync from './pages/mobix/mobixSync';
import JotaiAsync from './pages/jotai/jotaiAsync';
import JotaiSync from './pages/jotai/jotaiSync';
import ReduxAsync from './pages/reduxtoolkit/reduxAsync';
import ReduxSync from './pages/reduxtoolkit/reduxSync';
import ZustandAsync from './pages/zustand/zustandAsync';
import ZustandSync from './pages/zustand/zustandSync';
import { RouterProvider } from 'react-router';
import GetByIdAsyncMobix from './pages/getById/getByIdAsyncMobix/getByIdAsyncMobix';
import GetByIdSyncMobix from './pages/getById/getByIdSyncMobix/getByIdSyncMobix';
import GetByIdSyncJotai from './pages/getById/getByIdSyncJotai/getByIdSyncJotai';
import GetByIdAsyncJotai from './pages/getById/getByIdAsyncJotai/getByIdAsyncJotai';
import GetByIdSync from './pages/getById/getbyidSyncRedux/getByIdSync';
import ContextSync from './pages/context/contextSync';
import ContextAsync from './pages/context/contextAsync';
import GetByIdContextSync from './pages/getById/getByIdContextSync/getByIdContextSync';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <MobixAsync />
        },
        {
          path: "mobixsync",
          element: <MobixSync />
        },
        {
          path: "jotaiasync",
          element: <JotaiAsync />
        },
        {
          path: "jotaisync",
          element: <JotaiSync />
        },
        {
          path: "reduxasync",
          element: <ReduxAsync />
        },
        {
          path: "reduxsync",
          element: <ReduxSync />
        },
        {
          path: "zustandasync",
          element: <ZustandAsync />
        },
        {
          path: 'zustandsync',
          element: <ZustandSync />
        },
        {
          path: "/getbyidasyncmobix/:id",
          element: <GetByIdAsyncMobix />
        },
        {
          path: "/getbyidsyncmobix/:id",
          element: <GetByIdSyncMobix />
        },
        {
          path: '/getbyidsyncjotai/:id',
          element: <GetByIdSyncJotai />
        },
        {
          path: "/getbyidasyncjotai/:id",
          element: <GetByIdAsyncJotai />
        },
        {
          path: "/getbyidsync/:id",
          element: <GetByIdSync />
        },
        {
          path: "contextsync",
          element: <ContextSync />
        },
        {
          path: "contextasync",
          element: <ContextAsync />
        },
        {
          path: "/getbyidcontextsync/:id",
          element: <GetByIdContextSync />
        }
      ]
    }
  ])
  return <RouterProvider router={router} />
}

export default App
