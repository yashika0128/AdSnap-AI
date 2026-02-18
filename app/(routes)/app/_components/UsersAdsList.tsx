"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';


function UsersAdsList() {
    const  [adsList, setAdsList] =useState([]);
    return (
        <div>
            <h2 className="font-bold text-2xl mb-2 mt-5">My Ads</h2>
            {adsList?.length == 0 &&
                <div className= 'p-5 border-dashed border-2 rounded-2xl flex flex-col items-center justify-center gap-2 mt-6'>
                    <Image src={'/signboard.png'} alt="No Ads"
                    width={200} height={200} className='w-20' />
                    <h2 className="text-center mt-2">You don't have any ads yet</h2>
                    <Button>Create New Ads</Button>
                </div>
            }
        </div>
    )
}

export default UsersAdsList