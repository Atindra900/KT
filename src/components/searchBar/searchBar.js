import React, { useState, useEffect } from 'react';
import './search-box.styles.css';
import { useContext } from 'react';
import MonsterContext from '../../context/monsters/monsterContext';

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useContext(MonsterContext);

  return (
    <div>
      <h1>searchBar</h1>
      <input
        // eslint-disable-next-line no-undef
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        type="text"
        className="search-box"
        placeholder="search monsters"
      />
    </div>
  );
};

export default React.memo(SearchBar);
