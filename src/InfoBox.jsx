import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1641970304222-b2b332808a4b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fGR1c3QlMjBzdG9ybXxlbnwwfHwwfHx8MA%3D%3D"
    // let info = {
    //     city:"Delhi",
    //     feelslike: 24.05,
    //     temp: 25.05,
    //     tempMin: 25.05,
    //     tempMax: 25.05,
    //     humadity: 47,
    //     weather: "haze",
    // };

    const HOT_URL ="https://images.unsplash.com/photo-1569422056966-6781ba633d8f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjU1fHxob3QlMjBzdW58ZW58MHx8MHx8fDA%3D"
    const COLD_URL ="https://images.unsplash.com/photo-1581608198007-4801faa3859a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D"
    const RAIN_URL ="https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnxlbnwwfHwwfHx8MA%3D%3D"
    return (
        <div className="InfoBox">
            {/* <h1>weatherInfo - {info.weather}</h1> */}
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
      <CardMedia
      sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon/>} 
        </Typography>
        <Typography variant="body2" color="text.secondary" component={"span"}>

          <p>Temperature = {info.temp}&deg;C</p>  
          <p>Humadity = {info.Humadity}</p>
          <p>Min Temp = {info.tempMin}&deg;C</p> 
          <p>Max Temp = {info.tempMax}&deg;C</p> 
          <p>The weather can be  describe as <i>{info.weather}</i> and feels like {info.feelslike}&deg;C</p> 
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
  
    )
  
}