"use client"
import React,{useState} from 'react';
import {useRouter} from 'next/navigation';
function RegisterPage() {
    const [email,setEmail]= useState("");
    const [password,setPassword]= useState(""); 
    const [confirmPassword,setConfirmPassword]= useState("");
    const router= useRouter();

    const handleSubmit= async (e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
    }
    // we can also use axios here
    try {
        //react-query can also be used here for better error handling and loading states
        //loading, error, debounce
        const res= await fetch('/api/auth/register',{
        method:"POST",
        headers:{
            "Content-Type":"application/json",//tells the server that we are sending json data
        },
        body:JSON.stringify({email,password}),
        });
        
        const data= await res.json();
        if(!res.ok){
            throw new Error(data.error || "Registration failed!");
        }
        console.log("User registered successfully:", data);
        router.push('/login');
            
        } catch (error) {
            
        }
    };
    
  return (
    <div>
      Register Page
    </div>
  )
}

export default RegisterPage
