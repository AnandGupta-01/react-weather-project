import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox( {updateInfo} ) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "b671e65bada6a642ce288103364d6927";

    let getweatherInfo = async () => { //city
      try {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelslike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
    
        };
        console.log(result);
        return result;
        } catch (err){
            throw err;
        }
    };

    let handleChange = (evt) => {
        
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt) => {
        try {
        evt.preventDefault();
        console.log(city);
        setCity("");  // clear input after fetching
       let newInfo = await getweatherInfo(city);
       updateInfo(newInfo);
    }  catch(err){
       setError(true);
    }
}

    return (
        <div className='SearchBox'>
            {/* <h3>Search for the weather</h3> */}
            <div>
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    required 
                    value={city} 
                    onChange={handleChange}
                />
                <br /> <br />
                <Button variant="contained" type='submit'>Search</Button>
                {error && <p style={{color: "red"}}>No place such exist!</p>}
            </form>
            </div>
        </div>
    );
}
