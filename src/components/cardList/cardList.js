import '../card/card';
import Card from '../card/card';

import './card-list.styles.css';

//context consumer
import { useContext } from 'react';
import MonsterContext from '../../context/monsters/monsterContext';
import { useFilterHook } from '../../customHooks/useFilterHook';

function CardList() {
  //context API
  let contextTest = useContext(MonsterContext);

  //customHook
  const filteredMonster = useFilterHook();

  return (
    <div className="card-list">
      {/* thorugh store
      {monsters.map(monster => {
        return (
          <Card
            key={monster.id}
            name={monster.name}
            email={monster.email}
            id={monster.id}
          />
        );
      })} */}
      {/* context
      {contextTest.mosters?.map(monster => (
        <Card
          key={monster.id}
          name={monster.name}
          email={monster.email}
          id={monster.id}
        />
      ))} */}

      {
        //custom hook
        filteredMonster?.map(monster => (
          <Card
            key={monster.id}
            name={monster.name}
            email={monster.email}
            id={monster.id}
          />
        ))
      }
    </div>
  );
}

export default CardList;
