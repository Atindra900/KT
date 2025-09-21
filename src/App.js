//import logo from './logo.svg';
import './App.css';

//import {BrowserRouter,HashRouter, Routes, Route} from "react-router-dom";

import { useDispatch, useSelector } from 'react-redux';
import { store } from './store/store';
import { monsterUpdate } from './store/monsters/monster.action.js';

import SearchBar from './components/searchBar/searchBar';
import CardList from './components/cardList/cardList.js';

import { useEffect, useState } from 'react';

//context Api
import MonsterContextWrapper from './context/monsters/monsterContextWrapper.js';

function App() {
  console.log('app11');
  // cookie , local storage, session storage

  //cookie
  //   document.cookie = "username=John Doe";
  //   let c = document.cookie;
  //   console.log(c);

  // //local Storage
  //   localStorage.setItem("name","ramprasad chaurasiya")
  //   let ls = localStorage.getItem("name");
  //   console.log(ls);

  // //Session Storage
  //   sessionStorage.setItem("location","calicut")
  //   let ss = sessionStorage.getItem("location");
  //   console.log(ss);

  //-----------------------------------------------------------

  //const [state,setState] = useState("");
  const [monsters, setMonsters] = useState([]);
  const [filteredMonsters, setFilteredMonsters] = useState([]);

  //checking redux concepts-----------------------------//

  //let monster2 = useSelector((state2)=>state2)

  let monster2 = filteredMonsters;

  //console.log(monster2);
  store.dispatch(monsterUpdate(monster2));

  //console.log(store.getState());
  // let monster3 = useSelector(state2=>state2);
  // console.log(monster3);
  //------------------------------------------------//
  // useEffect(()=>{
  //   console.log("after every paintiung");
  //   console.log(monsters);
  // })

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setMonsters(data);
        setFilteredMonsters(data);
      });
    // .catch((error)=>console.error("error ==>"+error));
  }, []);

  useEffect(() => {
    let testApi = async () => {
      try {
        let response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        // if(response.ok){
        //   console.error(response.status)
        //   console.error(response.headers.get('Cache-Control'))
        //   throw new Error("test Error")}

        let data = await response.text();

        console.log(data);
      } catch (error) {
        console.error(error);
      }
    };
    testApi();
  });

  // useEffect(()=>{
  //   setFilteredMonsters(monsters)
  //   //console.log(`ok ${filteredMonsters}`);
  // },[monsters])

  useDispatch(monsterUpdate);

  const onChangeHandler = e => {
    let x = monsters.filter(monster =>
      monster.name.toLowerCase().includes(e.target.value)
    );

    setFilteredMonsters(x);

    //redux addition
    // store.dispatch(monsterUpdate(x));
  };
  const xy = useSelector(s => s.mons);
  // console.log("hok");
  console.log('s.mons', xy);

  const sum = (a, b) => {
    return a + b;
  };

  App.sum = sum;

  //redux api

  // return (
  //   <div className="app-titl">
  //      <SearchBar prop1="test" filterFunc={onChangeHandler} ></SearchBar>

  //       {/* prop2={onChangeHandler}
  //       {console.log(filteredMonsters)} */}

  //      <CardList monsters={xy}> </CardList>

  //   </div>
  // )

  //context api return

  return (
    <MonsterContextWrapper>
      <div className="app-titl">
        <SearchBar handleSearchChange={onChangeHandler} />
        <CardList />
      </div>
    </MonsterContextWrapper>
  );

  // router return - not working

  //return(
  // <HashRouter>
  // <Routes>
  //  <Route path="/#" element={<SearchBar prop1="test" filterFunc={onChangeHandler}/>} />
  // <Route path='/Cards' element={ <CardList monsters={xy} /> } />
  // </Routes>
  // </HashRouter>
  //);
}

console.log('test1 zzz');
//debugger;

function Person(name) {
  this.name = name;

  this.print = function () {
    console.log(this.name);
  };

  this.print();
}

//Person("Ram zzz");

const obj1 = new Person('Ram zzz');

obj1.print();

export default App;
