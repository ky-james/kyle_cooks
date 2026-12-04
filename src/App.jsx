import { useEffect, useRef, useState } from 'react'
import BottomNav from './components/BottomNav.jsx'
import DishDetail from './components/DishDetail.jsx'
import MenuList from './components/MenuList.jsx'
import PantryView from './components/PantryView.jsx'
import { dishes } from './data/dishes.js'

export default function App() {
  const [tab, setTab] = useState('menu') // 'menu' | 'pantry'
  const [dishId, setDishId] = useState(null) // which dish is open (null = show the list)
  const [countryFilter, setCountryFilter] = useState(null)
  const menuScrollPosition = useRef(0)

  const dish = dishes.find((d) => d.id === dishId)

  // Open new views at the top and restore the menu position when returning from a dish.
  useEffect(() => {
    const scrollTop = tab === 'menu' && dishId === null ? menuScrollPosition.current : 0
    window.scrollTo({ top: scrollTop, behavior: 'instant' })
  }, [tab, dishId])

  const changeTab = (next) => {
    setTab(next)
    setDishId(null)
  }

  const openDish = (nextDishId) => {
    menuScrollPosition.current = window.scrollY
    setDishId(nextDishId)
  }

  let screen
  if (tab === 'pantry') {
    screen = <PantryView />
  } else if (dish) {
    screen = <DishDetail dish={dish} onBack={() => setDishId(null)} />
  } else {
    screen = (
      <MenuList
        dishes={dishes}
        onSelect={openDish}
        countryFilter={countryFilter}
        onCountryFilterChange={setCountryFilter}
      />
    )
  }

  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <div key={`${tab}-${dishId ?? 'list'}`} className="screen-enter flex flex-1 flex-col">
        {screen}
      </div>
      <footer className="w-full max-w-[42rem] mx-auto px-page-margin py-lg border-t border-outline-variant text-center">
        <p className="font-label text-label-sm text-on-surface-variant">Cooked ❤️ with by Kyle James</p>
      </footer>
      <BottomNav active={tab} onChange={changeTab} />
    </div>
  )
}