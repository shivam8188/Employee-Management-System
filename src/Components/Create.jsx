import React, { useState } from "react";
import style from "./create.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Create = () => {
  let [name, setName] = useState("");
  let [salary, setSalay] = useState("");
  let [company, setCompany] = useState("");

  let nameData = (e) => {
    setName(e.target.value);
  };
  let salaryData = (e) => {
    setSalay(e.target.value);
  };
  let companyData = (e) => {
    setCompany(e.target.value);
  };

  const navigate = useNavigate();

  const formHandler = (e) => {
    e.preventDefault();
    let payload = { name: name, salary: salary, company: company };
    axios
      .post(
        "https://6997f6a8d66520f95f162512.mockapi.io/api/v1/crud-operation",
        payload
      )
      .then(() => {
        navigate("/read");
      })
      .catch(() => {
        console.log("Something went wrong!");
      });
  };

  return (
    
    <div className={style.container}>
      <div className={style.card}>
        <div className={style.title}>Create Employee</div>
        <div className={style.subtitle}>Add a new Employee Record</div>

        <form onSubmit={formHandler}>
          <div className={style.field}>
            <label className={style.label}>NAME</label>
            <input
              className={style.input}
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={nameData}
              required
            />
          </div>

          <div className={style.field}>
            <label className={style.label}>SALARY</label>
            <input
              className={style.input}
              type="number"
              placeholder="Enter salary"
              value={salary}
              onChange={salaryData}
              required
            />
          </div>

          <div className={style.field}>
            <label className={style.label}>COMPANY</label>
            <input
              className={style.input}
              type="text"
              placeholder="Enter company"
              value={company}
              onChange={companyData}
              required
            />
          </div>

          <div className={style.actions}>
            <button type="button" className={`${style.btn} ${style.btnSecondary}`} onClick={()=>navigate('/read')}>Cancel</button>
            <button type="submit" className={`${style.btn} ${style.btnPrimary}`}>Create</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;