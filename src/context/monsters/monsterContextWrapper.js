import MonsterContext from './monsterContext';

import { useEffect, useState } from 'react';

let MonsterContextWrapper = props => {
  const [monsters, setMonsters] = useState([]);
  const [monstersList, setMonstersList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setMonsters(data);
        setMonstersList(data);
        console.log('data', data);
      });
  }, []);

  //only useful for context api
  useEffect(() => {
    const filteredMonsters = monstersList.filter(monster =>
      monster.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setMonsters(filteredMonsters);
    console.log('hhh');
  }, [searchTerm]);

  return (
    <MonsterContext.Provider
      value={{ monsters, setMonsters, searchTerm, setSearchTerm }}
    >
      {props.children}
    </MonsterContext.Provider>
  );
};

export default MonsterContextWrapper;
