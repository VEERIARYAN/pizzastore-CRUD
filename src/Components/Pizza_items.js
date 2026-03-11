import { useState,useEffect } from "react";
import axios from 'axios';
import {useNavigate} from "react-router-dom"; 

function Pizza_items(){

    const [pizza_items ,setPizza_items]=useState([]);
    const navigate =useNavigate();
    useEffect(()=>{
            fetchpizza_items();
    }, [])


    const fetchpizza_items=()=>{
        axios.get('http://localhost:5000/pizza_items')
                .then(response => {
                        setPizza_items(response.data);
                })
                .catch(error=>{
                    console.error('there is error in fetching data',error)
                })
    }

    const handleDelete =(id) =>{
        axios.delete(`http://localhost:5000/pizza_items/${id}`)
                .then(response => {
                       fetchpizza_items();
                })
                .catch(error=>{
                    console.error('there is error in deleteing data',error)
                })
    }

    return(
        
        <div className="container mt-4">
            <h2>pizza_items</h2>
            <h3>here is what we have</h3>
            <div className="row">
                {pizza_items.map(pizza=> (
                <div className="col-md-4" key={pizza.id}>
                    <div className="card mb-4">
                    <img src={pizza.image} height={300} className="card-img-top"  />
                        <div className="card-body">
                            <h5 className="card-title">{pizza.pizza_name}</h5>
                            <p className="card-text">cost:${pizza.cost}</p>
                            <p className="card-text">size:{pizza.size}</p>
                            <p className="card-text">type:{pizza.type}</p>
                            <p className="card-text">description:{pizza.Description}</p>
                        <button className="btn btn-danger me-2" onClick={()=>handleDelete(pizza.id)}>DELETE</button>
                        <button  className="btn btn-warning" onClick={()=> navigate(`/Updateitems/${pizza.id}`)}>UPDATE</button>
                        
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
        
    )
}

export default Pizza_items;