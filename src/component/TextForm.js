import React from 'react'
import { useState } from 'react'



export default function TextForm(props) {

    const handleUpClick = () => {
        //   console.log('handeUpClick'+text)
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to Uppercase!","success")
    }
    const handleLoClick = () => {
        //   console.log('handeUpClick'+text)
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to LowerCase!","success")

    }
    const handleOnChange = (event) => {
        //   console.log('handeOnChange')
        setText(event.target.value);
    }
    
    const handleSpace = () => {
        let newText = text.split(/\s+/); // Split by one or more spaces
        setText(newText.join(" "));     // Join with a single space
        props.showAlert("Remove all Extra Space!","success")
    };




    const [text, setText] = useState('');
    return (
        <>
            <div>
                <h2>{props.heading}</h2>
                <div className="mb-3">
                    <textarea className="form-control" value={text} onChange={handleOnChange} id="TextInput" rows="8" ></textarea>
                </div>
                <button className='btn btn-primary mx-2 my-1' onClick={handleUpClick} >Convert to UpperCase </button>
                <button className='btn btn-primary mx-2 my-1' onClick={handleLoClick} >Convert to LowerCase </button>
                <button className='btn btn-primary mx-2 my-1' onClick={handleSpace}   >Remove Extra Space </button>
            </div>
            <div className='container my-3'>

                <h2> Enalyze you summary</h2>
                <p> <b>Word</b> {text.split(' ').length}  <b>Length</b> {text.length}</p>
                <p> {0.008 * text.split(' ').length} Minutes read</p>
                <h3>Preview</h3>
                <p>{text.length>0 ? text: "Enter some text"}</p>

            </div>

        </>
    )
}