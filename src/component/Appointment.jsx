import axios from "axios";
import { useState } from "react";

function Appointment() {

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    problem: "",
    address: "",
    email: "",
    doctor: "",
    date: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/appointment/book`,
        form
      );

      alert(res.data.message);

      if (res.data.success) {

        setForm({
          name: "",
          age: "",
          gender: "",
          problem: "",
          address: "",
          email: "",
          doctor: "",
          date: ""
        });

      }

    } catch (error) {

      alert("Server Error ❌");
      console.log(error);

    }

  };

  return (

    <section className="appointment" id="appointment">

      <h2>Book Appointment</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={form.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          type="text"
          name="problem"
          placeholder="Enter Problem"
          value={form.problem}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Enter Address"
          rows="3"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>
          <option>Dr. Sarah Johnson</option>
          <option>Dr. Emily Smith</option>
          <option>Dr. Alex Brown</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Book Appointment
        </button>

      </form>

    </section>

  );
}

export default Appointment;