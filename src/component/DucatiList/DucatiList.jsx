import { useState } from "react";
import ducatiJSON from "../../data/ducati.json";
import "./DucatiList.css";
import DucatiItem from "../DucatiItems/DucatiItem";

function DucatList() {
  const [ducatis] = useState(ducatiJSON);
  const [filterDucatis, setFilterDucatis] = useState(ducatiJSON);
 const handleSearch = (e) => {
  const keyword = e.target.value.toLowerCase();

  const search = ducatis.filter((item) =>
    Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(keyword)
  );

  setFilterDucatis(search);
};


  return (
    <>
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Bugatti_logo.svg/1280px-Bugatti_logo.svg.png" alt="" className="ducati-logo"/>
    <input type="text" placeholder="Search BUGATTI..." className="search" onChange={handleSearch} />
      <div className="list-ducati">
     <div className="list-ducati">
     {filterDucatis.length === 0 ? (
    <div>data tidak ditemukan</div>
    ) : (
    filterDucatis.map((item) => (
      <DucatiItem key={item.id} ducati={item} />
    ))
  )}
</div>
    </div>
    </>
  
  );
}

export default DucatList;