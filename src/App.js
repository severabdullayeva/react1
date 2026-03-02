import './App.css';
import { useState } from 'react';
function App() {

  const [password, setPassword] = useState("");
  const [hintVisible, setHintVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);


  const [inputClass, setInputClass] = useState("input-default");

  const handleChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    const isValidLength = value.length >= 10;
    const isValidChars = /^[a-zA-Z0-9]*$/.test(value);
    const isValid = isValidLength && isValidChars;


    setHintVisible(!isValid && isClicked);


    if (!isClicked) {
      setInputClass("input-default");
    } else if (isValid) {
      setInputClass("input-success");
    } else {
      setInputClass("input-error");
    }
  };

  const showChange = (e) => {
    console.log(password);
    setPassword("")

    e.preventDefault()
  }

  const handleClick = () => {
    setHintVisible(true)
    setIsClicked(true)
  }



  return (
    <div>

      <form>
        <input type='email' placeholder='email' />
        <br />
        <input value={password} type='password' placeholder='password'
          onChange={handleChange}
          onClick={handleClick}
          className={inputClass}
        />
        <br />
        {hintVisible ? <h5>Parol minimum 10 simvol, hərf və ya rəqəm yazin.</h5> : false}
        <button onClick={showChange}>Show</button>
      </form>

    </div >

  )
}

export default App;
