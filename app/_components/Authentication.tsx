"use client"

import { auth } from '@/configs/firebaseConfig';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React from 'react'
import { useRouter } from "next/navigation"

function Authentication({ children }: any) {
    const router = useRouter();   // 👈 ADD THIS
    const provider = new GoogleAuthProvider();

    const onButtonPress = async () => {
        try {
            const result = await signInWithPopup(auth, provider);

            const user = result.user;
            console.log(user);

            // ✅ REDIRECT AFTER SUCCESS
            router.push("/app");

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div>
            <div onClick={onButtonPress}>
                {children}
            </div>
        </div>
    )
}

export default Authentication
