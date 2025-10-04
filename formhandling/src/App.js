import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  let [name, setName] = React.useState('');
  let [email, setEmail] = React.useState('');
  let [password, setPassword] = React.useState('');
  let [errors, setErrors] = React.useState({});
  let [submittedData, setSubmittedData] = React.useState([]);

  const handlechange = (e) => {
    const { name, value } = e.target;
    if (name === 'username') setName(value);
    else if (name === 'email') setEmail(value);
    else if (name === 'password') setPassword(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password.trim()) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setSubmittedData([...submittedData, { name, email, password }]);
      setName('');
      setEmail('');
      setPassword('');
    }
  }
  return (
    <div className="App">
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-inner">
          <input type="text" className="input-field" name="username" value={name} onChange={handlechange} placeholder='Username' />
          <div className="error-msg">{errors.name}</div>
          <input type="email" className="input-field" name="email" value={email} onChange={handlechange} placeholder='Email' />
          <div className="error-msg">{errors.email}</div>
          <input type="password" className="input-field" name="password" value={password} onChange={handlechange} placeholder='Password' />
          <div className="error-msg">{errors.password}</div>
          <button type='submit' className="submit-btn">Submit</button>
        </div>
      </form>
      {submittedData.length > 0 && (
        <div className="submitted-data">
          <h3>Submitted Data:</h3>
          <ul>
            {submittedData.map((data, index) => (
              <li key={index}>
                Name: {data.name}, Email: {data.email}, Password: {data.password}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
