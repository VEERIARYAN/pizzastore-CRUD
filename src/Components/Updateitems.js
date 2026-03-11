import { useFormik } from "formik";
import * as Yup from 'yup';
import axios from 'axios';
import {useNavigate} from "react-router-dom";  
import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";

function Updateitems(){
    const {id}=useParams();
    const [pizza,setPizza_items] = useState(null);


    const navigate= useNavigate();

    useEffect(()=>{
        axios.get(`http://localhost:5000/pizza_items/${id}`)
                .then(response => {
                        setPizza_items(response.data);
                })
                .catch(error=>{
                    console.error('there is error in fetching data',error)
                })
    },[id])

    const formik = useFormik({
        initialValues:{
            image      :pizza?.image ||'',
            pizza_name :pizza?.pizza_name ||'',
            cost       :pizza?.cost ||'',
            size       :pizza?.size ||'',
            type       :pizza?.type ||'',
            description:pizza?.description ||''
        },
        enableReinitialize:true,
        validationSchema: Yup.object({
            image       : Yup.string().required("image URL is required"),
            pizza_name  : Yup.string().min(5,"name must be at least 5 characters").required("name is required"),
            cost        : Yup.number().min(1,"price must be more than 1").required("prices is reuqired"),
            size        : Yup.number().min(1,"number must be at leas 1").required("size is required"),
            type        : Yup.string().required("type of pizza is required"),
            description : Yup.string().min(1,"description must be at leas 10 words").required("Description of the pizza is required")

        
        }),
        onSubmit:(values , {setSubmitting,resetForm,setStatus})=>{
            axios.put(`http://localhost:5000/pizza_items/${id}`,values)
                .then(response=>{
                    setStatus('success');
                    resetForm();
                    navigate('/Pizza_items');
                })
                .catch(error=>{
                    setStatus('error');
                })
                .finally(()=>{
                    setSubmitting(false);
                })
        },
    });

    return (
        <div className="container mt-4">
            <h2>Update Items</h2>

            <form onSubmit={formik.handleSubmit}>
            <label htmlFor="image" className="form-label">Image URL</label>
                <div className="mb-3">
                    <input id="image"
                            name="image"
                            type="text"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.image}                            
                            />

                            {
                                formik.touched.image && formik.errors.image ?(
                                    <div className="text-danger">{formik.errors.image}</div>
                                ): null
                            }
                </div>

                <label htmlFor="pizza_name" className="form-label">Pizza name</label>
                <div className="mb-3">
                    <input id="pizza_name"
                            name="pizza_name"
                            type="text"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.pizza_name}                            
                            />

                            {
                                formik.touched.pizza_name && formik.errors.pizza_name ?(
                                    <div className="text-danger">{formik.errors.pizza_name}</div>
                                ): null
                            }
                </div>

                <label htmlFor="cost" className="form-label">Cost</label>
                <div className="mb-3">
                    <input id="cost"
                            name="cost"
                            type="number"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.cost}                            
                            />

                            {
                                formik.touched.cost && formik.errors.cost ?(
                                    <div className="text-danger">{formik.errors.cost}</div>
                                ): null
                            }
                </div>


                <label htmlFor="size" className="form-label">size</label>
                <div className="mb-3">
                    <input id="size"
                            name="size"
                            type="number"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.size}                            
                            />

                            {
                                formik.touched.size && formik.errors.size ?(
                                    <div className="text-danger">{formik.errors.size}</div>
                                ): null
                            }
                </div>

                <label htmlFor="type" className="form-label">type</label>
                <div className="mb-3">
                    <input id="type"
                            name="type"
                            type="text"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.type}                            
                            />

                            {
                                formik.touched.type && formik.errors.type ?(
                                    <div className="text-danger">{formik.errors.type}</div>
                                ): null
                            }
                </div>

                <label htmlFor="description" className="form-label">description</label>
                <div className="mb-3">
                    <input id="description"
                            name="description"
                            type="text"
                            className="form-contorl"
                            onChange={formik.handleChange}
                            value={formik.values.description}                            
                            />

                            {
                                formik.touched.description && formik.errors.description ?(
                                    <div className="text-danger">{formik.errors.description}</div>
                                ): null
                            }
                </div>

                <button type="submit" className="btn btn-primary">submit</button>
            </form>
        </div>
    )
    
    
}

export default Updateitems;