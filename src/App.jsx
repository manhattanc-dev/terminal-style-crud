import { useState } from 'react'
import './App.css'
import ProcessId from './components/ProcessId'
import Header from './components/Header'
import AddItemForm from './components/AddItemForm'
import ItemList from './components/ItemList'
import ControlPanel from './components/ControlPanel'

function App() {
  const [isAscending, setIsAscending] = useState(true)
  const [randomCode, setRandomCode] = useState(() => Math.random())
  const [itemList, setItemList] = useState([
    { id: 1, price: 100 },
    { id: 2, price: 200 },
    { id: 3, price: 300 },
    { id: 4, price: 400 },
    { id: 5, price: 500 }
  ]);

  function toggleSort() {
    setIsAscending(!isAscending)
  }

  const sortedList = [...itemList].sort((a, b) => {
    return isAscending ? a.price - b.price : b.price - a.price
  });

  function deleteItem(id) {
    const updatedList = itemList.filter(item => item.id !== id)
    setItemList(updatedList)
  }

  function addItem(price) {
    const newItem = {
      id: Date.now(),
      price: price
    }
    setItemList([...itemList, newItem])
  }

  return (
    <div className="App">
      <ProcessId randomCode={randomCode} />
      <Header />
      <AddItemForm onAdd={addItem} />
      <ItemList items={sortedList} onDelete={deleteItem} />
      <ControlPanel onSort={toggleSort} onGenerateNew={() => setRandomCode(Math.random())} />
    </div>
  )
}

export default App