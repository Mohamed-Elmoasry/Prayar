import { useEffect, useState } from 'react'
import './App.css'
import Prayer from './Component/Prayer'
import axios from "axios";

function App() {

  const [PrayarTiem, setPrayarTiem] = useState({})
  const [City, setCity] = useState("")
  const [date, setdate] = useState("")


  const cities = [
    { name: "القاهره", value: "Cairo" },
    { name: "الاسكندريه", value: "Alexandria" },
    { name: "المنصوره", value: "Mansoura" },
    { name: "اسوان", value: "Aswan" },
    { name: "الاقصر", value: "Luxor" },
    { name: "بني سويف", value: "Beni Suef" },
    { name: "الفيوم", value: "Faiyum" },
    { name: "المنيا", value: "Minya" },
    { name: "الجيزه", value: "Giza" },
  ]


  async function PrayerTiem() {
  try {
    const res = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=${City}&country=EG`
    );

    setPrayarTiem(res.data.data.timings);
    setdate(res.data.data.date.gregorian);
  } catch (err) {
    console.log(err);
  }
}


  console.log(City);


  useEffect(() => {
  PrayerTiem()
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [City])



  const formatTimes = (tiem) => {
    if (!tiem) {
      return "00:00"
    }
    let [hours, minutes] = tiem.split(":").map(Number)
    const perd = hours >= 12 ? "PM" : "AM"
    hours = hours % 12 || 12;
    return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${perd}`
  }




  return (
    <section>
      <div className="container">
        <div className="top-sec">
          <div className="city">
            <h3>المدنيه</h3>
            <select name="" id="" onChange={(e) => setCity(e.target.value)}>
              {cities.map((city_Obj) => (
                <option key={city_Obj.value} value={city_Obj.value}>{city_Obj.name}</option>
              ))}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{date.date}</h4>

          </div>
        </div>
        <Prayer name="الفجر" tiem={formatTimes(PrayarTiem.Fajr)} />
        <Prayer name="الظهر" tiem={formatTimes(PrayarTiem.Dhuhr)} />
        <Prayer name="العصر" tiem={formatTimes(PrayarTiem.Asr)} />
        <Prayer name="المغرب" tiem={formatTimes(PrayarTiem.Maghrib)} />
        <Prayer name="العشاء" tiem={formatTimes(PrayarTiem.Isha)} />

      </div>
    </section>
  )
}

export default App
