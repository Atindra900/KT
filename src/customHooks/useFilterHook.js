import { useContext } from 'react';
import MonsterContext from '../context/monsters/monsterContext';

export function useFilterHook() {
  const { monsters, searchTerm } = useContext(MonsterContext);

  return monsters.filter(monster =>
    monster.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}
