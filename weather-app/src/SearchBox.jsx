import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox() {

    let [city, setCity] = useState("");

    const API_URL= "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY= "e9322c3e2de7a7f3aa90d0fc419195f5";

    let getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let data = await response.json();
        console.log(data);
        

        let result = {
            temp: data.main.temp,
            tempMin: data.main.temp_min,
            tempMax: data.main.temp_max,
            humidity: data.main.humidity,
            feelsLike: data.main.feels_like,
            weather: data.weather[0].description,
        }
        console.log(result);
        
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit =(event) => {
        event.preventDefault();
        console.log(city);
        setCity("");
        getWeatherInfo();
    }

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <h3>Search for the Weather</h3>
                <TextField id="outlined-basic" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br /><br />
                <Button type="submit" variant="contained" >Search</Button>
            </form>
        </div>
    )
}