import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const navItem =
  "px-4 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white"

const activeItem =
  "bg-blue-600 text-white shadow-lg scale-105"

const Layout = () => {
  return (
    <div>
      <div className="sticky top-0 z-50 bg-gray-900">
        <div className="flex flex-wrap justify-center gap-4 p-4 text-lg font-semibold text-gray-300">
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            MobX Async
          </NavLink>

          <NavLink
            to="mobixsync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            MobX Sync
          </NavLink>

          <NavLink
            to="jotaiasync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Jotai Async
          </NavLink>

          <NavLink
            to="jotaisync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Jotai Sync
          </NavLink>

          <NavLink
            to="reduxasync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Redux Async
          </NavLink>

          <NavLink
            to="reduxsync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Redux Sync
          </NavLink>

          <NavLink
            to="zustandasync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Zustand Async
          </NavLink>

          <NavLink
            to="zustandsync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Zustand Sync
          </NavLink>
          <NavLink
            to="contextsync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Context Sync
          </NavLink>
          <NavLink
            to="contextasync"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeItem : ""}`
            }
          >
            Context Async
          </NavLink>

        </div>
      </div>

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
