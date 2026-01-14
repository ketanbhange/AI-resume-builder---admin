import { Loader, Loader2, PlusSquare } from 'lucide-react'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { v4 as uuidv4 } from 'uuid';

import { useUser } from '@clerk/clerk-react';
import GlobalApi from './../../../service/GlobalApi';
import { Navigate , useNavigate } from 'react-router-dom';

function AddResume() {
    let [openDialog , setOpenDialog] = useState(false);  
    let [resumeTitle , setResumeTitle] = useState("");
    const {user} = useUser();
    const [loading , setLoading] = useState(false);
    const navigation=useNavigate();

    const onCreate=()=>{
        setLoading(true);
        const uuid=uuidv4();
        const data={
            data:{
                title:resumeTitle,
                resumeid:uuid,
                userEmail:user?.primaryEmailAddress?.emailAddress,
                userName: user?.fullName,
            }
        }


        GlobalApi.CreateNewResume(data).then(resp=>{
            console.log(resp.data.data.documentId);
            if(resp){
                setLoading(false);
                navigation('/dashboard/resume/'+resp.data.data.documentId+"/edit");
            }
        },(error)=>{
            setLoading(false);
        })
    }
    return (
        <div>
            <div className='p-14 py-24 border item-center flex justify-center bg-secondary rounded-lg h-[280px]hover:scale-105 transition-all hover:shadow-md cursor-pointer' 
            onClick={()=>setOpenDialog(true)}>
                <PlusSquare />
            </div>

            <Dialog open={openDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create New Resume </DialogTitle>
                        <DialogDescription>
                            <p>Add a title for your new resume</p>
                            <Input className="my-2" placeholder="Ex.Full Stack resume"
                            onChange={(e)=>setResumeTitle(e.target.value)} 
                            />
                        </DialogDescription>
                        <div className='flex justify-end gap-5'>
                            <Button onClick={()=>setOpenDialog(false)} variant="ghost">Cancel</Button>
                            <Button disabled={!resumeTitle||loading}
                                   onClick={()=>onCreate()}>
                                {
                                    loading?
                                    <Loader2 className='animate-spin'/> : 'Create'
                                }
                                Create</Button>
                        </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>

        </div>
    )
}

export default AddResume