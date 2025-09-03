import "../Styles/Hero.css";
import Button from "./Button";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Form from "./Form";
import image from "../assets/img.svg";

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero">
        <div className="hero-top">
          <h1 className="heading">Contact Us</h1>
          <p className="para">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Dignissimos, dicta! Aperiam quas, omnis dicta consequuntur maiores
            reiciendis adipisci rerum ab expedita. Lorem ipsum dolor, sit amet
            consectetur adipisicing elit. Consequatur, sunt!
          </p>
        </div>
        <div className="hero-bottom">
          <div className="hero-left">
            <div className="hero-btns">
              <div className="btns">
                <Button
                  text="Via Support Chat"
                  icon={<MdMessage font-size="24px" />}
                />
                <Button
                  text="Via Call"
                  icon={<FaPhoneAlt font-size="20px" />}
                />
              </div>
              <Button
                isOutline={true}
                text="Via Email Form"
                icon={<MdEmail font-size="24px" />}
              />
            </div>
            <div className="form">
              <Form />
            </div>
          </div>
          <div className="hero-right">
            <img src={image} alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
