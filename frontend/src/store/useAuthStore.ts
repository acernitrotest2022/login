import {create} from "zustand";
import {toast} from "sonner";
import { authService } from "@/services/authService.ts";
import type { AuthState } from "@/types/store.ts";

export const useAuthStore = create<AuthState>((set, get) => ({
    accessToken: null,
    user: null,
    loading: false,

    // setAccessToken: (accessToken) => {
    // set({ accessToken });
    // },
    
    clearState: () => {
        set({
            accessToken: null,
            user: null,
            loading: false,
        })
    },


    signUp: async(username, password, email, firstName, lastName) => {
        try {
            set({loading: true});

            await authService.signUp(username, password, email, firstName, lastName);

            toast.success('Dang ky thanh cong, chuyen sang dang nhap!');

        } catch (error) {
            console.error(error);
            toast.error('Dang ky that bai!')
        } finally{
            set({loading: false});
        }
    },


    signIn: async(username, password) => {
        try {
           set({loading: true});
           
           const {accessToken} = await authService.signIn(username, password);
           set({accessToken});

           await get().fetchMe();


           toast.success('Dang nhap thanh cong!');

        } catch (error) {
            console.error(error);
            toast.error('Dang nhap that bai!');

        } finally {
            set({loading: false});
        }
    },


    signOut: async() => {
        try {
            get().clearState();
            await authService.signOut();
            toast.success('Dang xuat thanh cong!');

        } catch (error) {
            console.error(error);
            toast.error('Dang xuat that bai!');
            
        }
    },


    fetchMe: async() => {
        try {
           set({loading: true});
           const user = await authService.fetchMe();
           set({user});

        } catch (error) {
            console.error(error);
            set({user: null, accessToken: null});
            toast.error('Loi khi lay du lieu nguoi dung. Hay thu lai!');

        } finally {
            set({loading: false});

        }
    }

    
    
    


})) 