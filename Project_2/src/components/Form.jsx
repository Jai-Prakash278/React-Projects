import { useState } from "react";
import Button from "./Button";
import "../Styles/Form.css";

const Form = () => {
  const [name, setName] = useState("Sonam")
  const [email, setEmail] = useState("abcd@gmail.com")
  const [text, setText] = useState("")

  const onSubmit = (e) => {
    e.preventDefault();

    setName(e.target[0].value);
    setEmail(e.target[1].value);  
    setText(e.target[2].value);
    // setName("name", e.target[0].value);
    // setEmail("email", e.target[1].value);
    // setText("text", e.target[2].value);
  }

  return (
    <div>
      <form className="form-container" onSubmit={onSubmit}>
        <div className="inputs">
          <div className="name">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="name">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="name">
            <label htmlFor="email">Text</label>
            <textarea rows={6}></textarea>
          </div>
        </div>
        <div className="form-btn">
          <Button text="Submit" />
        </div>
      </form>

      <div className="data">
        <h2>Form Data</h2>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Text:</strong> {text}</p>
      </div>
    </div>
  );
};

export default Form;
