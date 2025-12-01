import React, { useRef, useState } from 'react';

function FormPage() {
  const inputRef = useRef(null);
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Submitted: " + name);
  }

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <h2>React Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)} // Event
        />
        <button type="submit">Submit</button>
      </form>

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default FormPage;
