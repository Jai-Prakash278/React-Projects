import React, { useState } from "react";
import Button from "./Button";

const Form = () => {

    const [weight, setWeight] = useState();
    const [height, setHeight] = useState();
    const [bmi, setBmi] = useState('');
    const [msg, setMsg] = useState('');

    const calcBmi = (e) => {
        e.preventDefault();

        if(weight === '0' || height === '0'){
            alert("Please enter a valid weight and height");
        }else{
            // BMI Calculation
            let heightInMeters = height * 0.3048;
            let bmi = (weight / (heightInMeters * heightInMeters));
            setBmi(bmi.toFixed(2));

            // Logic for message
            if(bmi < 18.5){
                setMsg("Underweight");
            }
            else if(bmi >= 18.5 && bmi < 24.9){
                setMsg("Healthy");
            }
            else if(bmi >= 25 && bmi < 29.9){
                setMsg("Overweight");
            }
            else{
                setMsg("Obesity");
            }
        }
    }

    const reload = () => {
        window.location.reload();
    }

  return (
    <div className="w-[350px] bg-gray-200 shadow-lg shadow-black-500/50 p-6 rounded-lg flex flex-col gap-4 items-center justify-center m-auto">
      <h2 className="font-bold text-xl">BMI Calculator</h2>
      <form
        onSubmit={calcBmi}
        className="w-full flex flex-col gap-2 items-center justify-center"
      >
        <div className="flex flex-col w-full gap-1">
          <label htmlFor="weight" className="font-bold">
            Weight (kg) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="weight"
            value={weight}
            placeholder="Enter your weight"
            className="border-1 border-blue-300 p-2 rounded font-medium text-md"
            required
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>
        <div className="flex flex-col w-full gap-1">
          <label htmlFor="height" className="font-bold">
            Height (ft) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="height"
            value={height}
            placeholder="Enter your height"
            className="border-1 border-blue-300 p-2 rounded font-medium text-md"
            required
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2 mt-3">
          <Button text="Calculate" isOutline={true} type="submit" />
          <Button text="Reload" isOutline={false} type="submit" onClick = {reload} />
        </div>

        <div className="mt-2 flex flex-col text-center">
            <p className="text-md font-medium">Your BMI is: <span className="text-lg"> {bmi} </span></p>
            <p className="text-sm font-medium">{msg}</p>
        </div>
      </form>
    </div>
  );
};

export default Form;
