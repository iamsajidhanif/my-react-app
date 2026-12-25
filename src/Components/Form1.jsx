import React, { useState } from "react";

// 70. Forms Part 1 (Managing Form Data using States):

const Form1 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [agree, setAgree] = useState("");
  const [city, setCity] = useState("");

  const onSubmitForm = (e) => {
    console.log(e);
    e.preventDefault(); // It prevents page refresh after form submission
    console.log({ name, email, password, msg, agree, city });
  };

  const onChangeName = (e) => {
    setName(e.target.value);
  };

  const onChangeEmail = (e) => {
    setEmail(e.target.value);
  };

  const onChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const onChangeTextarea = (e) => {
    setMsg(e.target.value);
  };

  const onChangeCheckbox = (e) => {
    console.log(e.target.checked); // NOTE: e.target.checked
    setAgree(e.target.checked);
  };

  const onChangeCity = (e) => {
    console.log(e.target.value);
    setCity(e.target.value);
  };

  return (
    <>
      <h2 className="mt-4 mr-10 text-blue-600 text-4xl font-bold flex justify-center">Contact Form 1</h2>
      
      <div className="flex items-center justify-center">
        <form onSubmit={onSubmitForm}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={onChangeName}
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
          />
          <br />
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={onChangeEmail}
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={onChangePassword}
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
          />
          <br />
          <textarea
            placeholder="Type your message"
            value={msg}
            onChange={onChangeTextarea}
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-5 py-2 focus:outline-none focus:border-blue-500"
          />

          <div className="flex">
            <select
              value={city}
              onChange={onChangeCity}
              className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-14 py-2 focus:outline-none focus:border-blue-500"
            >
              <option>Karachi</option>
              <option>Lahore</option>
              <option>Islamabad</option>
            </select>
          </div>
          <br />

          <div className="flex">
            <input
              type="checkbox"
              checked={agree}
              onChange={onChangeCheckbox}
            />

            <p>&nbsp; I agree with the terms and conditions</p>
          </div>

          <br />
          <button
            type="submit"
            className="ml-20 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-3 rounded-lg transition"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default Form1;
