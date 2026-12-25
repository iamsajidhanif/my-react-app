import React, { useState } from "react";

// 71. Forms Part 2 (Managing Form Data in Single State):

const Form2 = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Destructuring the object through "e.target"
  const onChangeHandler = (e) => {
    const { name, value } = e.target; // NOTE: destructuring object

    console.log(e.target.name); // name="name", name="email", name="course"

    console.log(e.target.value); // we receive actual values here

    setForm({
      ...form,
      [name]: value, // [name] dynamically using
    });
  };

  const onSubmitHandler = (e) => {
    e.preventDefault(); // It prevents page refresh after form submission

    // Form Validations:

    if (!form.name || !form.email || !form.course) {
      alert("Please fill all required fields");
      return;
    }

    alert("Form Submitted Successfully!");
    console.log(form); // we can see the form object in console
  };

  return (
    <>
      <form onSubmit={onSubmitHandler}>
        <h2 className="ml-4 mt-4 mr-10 text-gray-600 text-4xl font-bold">
          Contact Form 2
        </h2>

        <div>
          <input
            type="text"
            name="name" // console.log(e.target.name);
            value={form.name} // console.log(e.target.value);
            onChange={onChangeHandler}
            placeholder="First Name"
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-gray-500"
          />
        </div>
        <div>
          <input
            type="email"
            name="email" // console.log(e.target.name);
            value={form.email} // console.log(e.target.value);
            onChange={onChangeHandler}
            placeholder="example@gmail.com"
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-gray-500"
          />
        </div>
        <div>
          <input
            type="text"
            name="course" // console.log(e.target.name);
            value={form.course} // console.log(e.target.value);
            onChange={onChangeHandler}
            placeholder="Course"
            className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-gray-500"
          />
        </div>

        <div className="ml-4 mt-4 text-2xl font-semibold">
          <p>FName: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>Course: {form.course}</p>
        </div>

        <br />
        <div>
          <button
            type="submit"
            className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-3 rounded-lg transition"
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default Form2;
