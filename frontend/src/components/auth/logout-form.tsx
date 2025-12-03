import React from 'react'
import { Button } from '../ui/button';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/store/useAuthStore';

const LogOut = () => {

    const {signOut} = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = async() => {
            try {
                await signOut();
                navigate('/signin');

            } catch (error) {
                console.error(error);

            }
    }
  return (
    <div>
      <Button onClick={handleLogout}>Dang xuat</Button>
    </div>
  )
}

export default LogOut;
