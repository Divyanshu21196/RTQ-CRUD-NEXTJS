'use client'
import { useCreateUserMutation } from '@/features/users/usersApi';
import { useRouter } from 'next/navigation';
import { useState } from "react";

export function useUserHandler(){
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');
      const [phone, setPhone] = useState('');
      const [website, setWebsite] = useState('');
    
      const router = useRouter();
      const [createUser, { isLoading, isSuccess, error }] = useCreateUserMutation();

    
      const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
        await createUser({ 
            name, 
            email, 
            phone, 
            website 
        }).unwrap();
        
        // Reset form
        setName('');
        setEmail('');
        setPhone('');
        setWebsite('');
        
        // Show success message briefly then redirect
        setTimeout(() => {
            router.push('/');
        }, 1500);
        
        } catch (err) {
        console.error('Failed to create user:', err);
        }
    };


    return { name, email, phone, website,isLoading, isSuccess, error, handleSubmit,setName,setEmail,setPhone,setWebsite }
}