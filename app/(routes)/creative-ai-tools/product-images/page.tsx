import FormInput from '../_components/FormInput';
import React, { useState } from 'react'
import PreviewResult from '../_components/PreviewResult';

type FormData= {
    file?: File|undefined,
    description: string,
    size: string,
    imageUrl?: string
}



function ProductImages(){

    const [formData, setFormData] = useState<FormData>();

    const onHandleInputChange= (field:string, value: string)=>{
       setFormData((prev:any)=>(
        {
            ...prev,
            [field]:value
        }
       )) 
    }   

    return (
        <div>
            <h2 className='font-bold text-2xl mb-3'>AI Product Generator</h2>
            <div className= 'grid grid-cols-1 md:grid-cols-3 gap-5 mt-4'>
                <div>
                    <FormInput 
                        onHandleInputChange={(field:string,value:string)=>onHandleInputChange(field,value)}
                        />
                </div>
                <div className='md:grid-cols-2'>
                    <PreviewResult/>
                </div>
          </div>
        </div>
    );
}


export default ProductImages;