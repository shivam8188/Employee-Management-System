import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import style from "./create.module.css";
const Read = () => {
  const [data, setData] = useState([]);
  //to get the data on read page
  function getData() {
    axios
      .get("https://6997f6a8d66520f95f162512.mockapi.io/api/v1/crud-operation")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      });
  }

  function handleDelete(id) {
    axios
      .delete(
        `https://6997f6a8d66520f95f162512.mockapi.io/api/v1/crud-operation/${id}`
      )
      .then(() => {
        getData();
      });
  }

  //read data for update
  const storeData=(id,name,salary,company)=>{
    //saving data in localstorage
    localStorage.setItem("id",id)
    localStorage.setItem("name",name)
    localStorage.setItem("salary",salary)
    localStorage.setItem("company",company)
  };
  //any modification we do it will reload the page
  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div className={style.pageHeader}>
        <h1 style={{margin:0,color:'#f8fafc'}}>Employees</h1>
        <div style={{color:'#94a3b8',marginTop:6}}>Manage employee records</div>
      </div>

      <div className={style.grid}>
        {data.map((eachData, index) => (
          <div className={style.empCard} key={eachData.id}>
            <div className={style.empHead}>
              <div>
                <div className={style.empName}>{eachData.name}</div>
                <div className={style.empCompany}>{eachData.company}</div>
              </div>
              <div className={style.empMeta}>#{index + 1}</div>
            </div>

            <div style={{marginTop:6, color:'#cbd5e1'}}>Salary: <strong style={{color:'#e6eef6'}}>₹{eachData.salary}</strong></div>

            <div className={style.actionsSmall}>
              <Link to="/update" onClick={()=>storeData(eachData.id,eachData.name,eachData.salary,eachData.company)}>
                <button className={style.btnEdit}>Edit</button>
              </Link>
              <button className={style.btnDelete} onClick={() => handleDelete(eachData.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Read;