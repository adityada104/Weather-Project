import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

import CardActionArea from '@mui/material/CardActionArea';

export default function InfoBox({info}) {
    const INIT_URL="https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww"
  const HOT_URL="https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SG90JTIwV2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
  const COLD_URL="https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q29sZCUyMFdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  const RAINY_URL="https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=sw_CRZcGopaGHDWqtT1M8y64k5uCcq-nro55Bw3YzyQ=";
    return (<div className="InfoBox">
     
        <div className="cardContainer">
         <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={info.humidity>80?RAINY_URL:(info.temp>30?HOT_URL:(info.temp<20?COLD_URL:INIT_URL))}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
<div>Temperature: {info.temp} °C</div>
<div>Feels Like: {info.feelslike} °C</div>
<div>Min Temperature: {info.tempMin} °C</div>
<div>Max Temperature: {info.tempMax} °C</div>
<div>Humidity: {info.humidity} %</div>
<div>The Weather can be Descirbed as <i>{info.weather}</i> and Feels Like: {info.feelslike}&deg;C</div>
          </Typography>
        </CardContent>
      </CardActionArea>
      
    </Card>
    </div>
    </div>)
}