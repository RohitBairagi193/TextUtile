import React, { useState } from 'react'
import './Text.css'

export default function Text(props) {
  const [text, setText] = useState('');
  const [original, setOriginal] = useState('');

  //change text
  const handleOnChange = (event) => {
    console.log("on change");
    setText(event.target.value);
    setOriginal(event.target.value); // Store the original text
  }

  //click on uppercase
  const UppercaseUPClick = () => {
    console.log("on click");
    let newText = text.toUpperCase();
    setText(newText);
  }

  //click on lowercase
  const LowercaseUPClick = () => {
    console.log("on click");
    let newText = text.toLowerCase();
    setText(newText);
  }

  // new text read
  const ClearOnClick = () => {
    let clear_text = "";
    setText(clear_text);
  }

  //original text
  const OriginalOnClick = () => {
    setText(original);
  }

  //copy to clipboard
  const CopyToClipboard = () => {
    navigator.clipboard.writeText(text).then(() => {
      console.log("Text copied to clipboard");
    }).catch(err => {
      console.error("Could not copy text: ", err);
    });
  }

  const CopyToClipboardO = () => {
    navigator.clipboard.writeText(original).then(() => {
      console.log("Text copied to clipboard");
    }).catch(err => {
      console.error("Could not copy text: ", err);
    });
  }
  
  //capitalize first letter of each sentence
  const CapitalizeFirstLetter = () => {
    let sentences = text.split('. ');
    let newText = sentences.map(sentence => sentence.charAt(0).toUpperCase() + sentence.slice(1)).join('. ');
    setText(newText);
  }

  return (
    <>
      <div className="grid-container">
        <div className="grid-item">
          <h3>{props.heading}</h3>
          <div className="form-floating">
            <textarea className="form-control" value={text} onChange={handleOnChange} placeholder="Enter your text here" id="floatingTextarea2" style={{ height: '150px' }}></textarea>
          </div>
          <button className="btn btn-outline-success mx-3" onClick={UppercaseUPClick}>Convert to Uppercase</button>
          <button className="btn btn-outline-success my-3 mx-3" onClick={LowercaseUPClick}>Convert to Lowercase</button>
          <button className="btn btn-outline-success my-3 mx-3" onClick={CapitalizeFirstLetter}>Capitalize First Letter</button>
          <button className="btn btn-outline-success my-3 mx-3" onClick={OriginalOnClick}>Original Text</button>
          <button className="btn btn-outline-success my-3 mx-3" onClick={CopyToClipboardO}>Copy Original Text</button>
          <button className="btn btn-outline-success my-3 mx-3" onClick={ClearOnClick}>Clear Textbox</button>
          <h5>Your text info</h5>
          <p>Words - {text.split(" ").filter(word => word.length > 0).length}, Characters - {text.length}, Read Time - {0.008 * text.split(" ").filter(word => word.length > 0).length} min.</p>
          <div className="grid-item">
            <h3>Here is new Text</h3>
            <div className='border border-dark p-3' style={{ height: '100%' }}>
              <p>{text}</p>
            </div>
            <button className="btn btn-outline-success my-3 mx-3" onClick={CopyToClipboard}>Copy to Clipboard</button>
          </div>
        </div>
      </div>
    </>
  )
}
