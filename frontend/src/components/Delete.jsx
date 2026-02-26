import React, { useEffect, useState } from 'react'
import AxiosInstance from './Axios'
import {Box, Button, Typography} from '@mui/material'
import AddBoxIcon from '@mui/icons-material/AddBox';
import { useNavigate, useParams } from 'react-router';
import MyMessage from './forms/Message';

function Delete() {
    const MyParameter = useParams()
    const MyId = MyParameter.id
    const [message,setMessage] = useState([])
    const navigate = useNavigate()

    const [myData,setMyData] = useState({
        name:"",
        description:"",
        country:"",
        league:"",
        attendance:0,
        city:"",
        characteristic:[],
    })

    const GetData = () => {
      AxiosInstance.get(`footballclub/${MyId}/`).then((res)=>{
        setMyData(res.data)
      })
    }  

    useEffect(() => {
      GetData()
    },[])

    const DeleteRecord = (event) => {
      event.preventDefault()
      AxiosInstance.delete(`footballclub/${MyId}/`)
      .then(()=>{
        setMessage(
          <MyMessage
            messageText={"You successfully deleted data to the database!"}
            messageColor={"green"}
          />
        )
        setTimeout(()=>{
          navigate('/')
        },1500)
      })
    }
    

  return (
    <div>
      <form onSubmit={DeleteRecord}>
        {message}
        <Box className={"TopBar"}>
          <AddBoxIcon/>
          <Typography sx={{marginLeft:"15px",fontWeight:"bold"}} variant='subtitle1'>Are you sure that you want to delete this record?</Typography>
        </Box>

        <Box className={"TextBox"}>
          <Typography>
            You will be deleting the club <strong>{myData.name}</strong> from <strong>{myData.city}</strong>.
          </Typography>
        </Box>

        <Box sx={{marginTop:"30px"}}>
          <Button type='submit' variant="contained" fullWidth>Delete</Button>
        </Box>
      </form>
    </div>
  )
}

export default Delete
