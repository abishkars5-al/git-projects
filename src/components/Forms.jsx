import { useMutation } from '@tanstack/react-query';
import axios from 'axios'
import { useFormik } from 'formik';
import React from 'react'
import * as Yup from "yup"

const addUser = async (user) => {
    const res = await axios.post("http://localhost:5000/users",user);
    return res.data;
}

const Forms = () => {
    const mutation = useMutation({
        mutationFn:addUser
    })

    const formik = useFormik({
        initialValues:{
            username:"",
            email:"",
            password:""
        },
        validationSchema:Yup.object({
            username:Yup.string().required("It's a required field").min(3),
            email:Yup.string().email("Invalid email format").required("It's a required field").min(3),
            password:Yup.string().required("It's a required field").min(4)
        }),
        onSubmit:async (values) => {
            try {
                await mutation.mutateAsync(values)
            } catch (error) {
                console.log("Error:",error);
                
            }
        }
    })
  return (
    <div>
        <form action="" onSubmit={formik.handleSubmit}>
            <input 
                type="text" 
                {...formik.getFieldProps("username")}
                placeholder='Enter username'
            />
            <input 
                type="text" 
                {...formik.getFieldProps("email")}
                placeholder='Enter email'
            />
            <input 
                type="text" 
                {...formik.getFieldProps("password")}
                placeholder='Enter password'
            />
            <button type='submit'>Submit</button>
            {mutation.isLoading && <p>Submitting....</p>}
            {mutation.isError && <p>Error:{mutation.error.message}</p>}
            {mutation.isSuccess && <p>User added
            successfully!</p>}
 
        </form>
    </div>
  )
}

export default Forms

