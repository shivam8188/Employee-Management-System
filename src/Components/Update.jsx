import React, { useEffect, useState } from "react";
import style from "./create.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Update = () => {
  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [company, setCompany] = useState("");

  useEffect(() => {
    setId(localStorage.getItem("id"));
    setName(localStorage.getItem("name") || "");
    setSalary(localStorage.getItem("salary") || "");
    setCompany(localStorage.getItem("company") || "");
  }, []);

  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    let payload = { name: name, salary: salary, company: company };
    axios
      .put(
        `https://6997f6a8d66520f95f162512.mockapi.io/api/v1/crud-operation/` + id,
        payload
      )
      .then(() => {
        navigate("/read");
      });
  };

  return (
    <div className={style.container}>
      <div className={style.card}>
        <div className={style.title}>Update Employee</div>
        <div className={style.subtitle}>Modify the fields and save changes</div>

        <form onSubmit={handleUpdate}>
          <div className={style.field}>
            <label className={style.label}>NAME</label>
            <input
              className={style.input}
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              onChange={(e) => setSalary(e.target.value)}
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
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </div>

          <div className={style.actions}>
            <button type="button" className={`${style.btn} ${style.btnSecondary}`} onClick={()=>navigate('/read')}>Cancel</button>
            <button type="submit" className={`${style.btn} ${style.btnPrimary}`}>Update</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Update;