import { useEffect, useState } from 'react';
import PeopleForm from './components/PeopleForm';
import PeopleList from './components/PeopleList';
import Digimon from './components/Digimon';

function App() {

  const [people, setPeople] = useState([]);

  let [click, setClicks] = useState(0);

  const addPerson = (newPerson) => {
    setPeople([...people, newPerson]);
  }

  // Mounting
  useEffect(() => {
    console.log("Mounting >> send req to api server to get products");
  }, [])


  //  Updating
  useEffect(() => {
    console.log("Updating click");
  }, [click])


  // Unmounting
  useEffect(() => {
    return () => {
      console.log("🧹 cleanup: runs on UNMOUNT");
    };
  });

  const handleClick = () => {
    setClicks(click++);
  }


  return (
    <>

      <button onClick={handleClick}>click me</button>
      <p>{click}</p>

      <PeopleForm addPerson={addPerson} />

      <PeopleList people={people} />

      <Digimon/>

    </>
  )
}

export default App;

