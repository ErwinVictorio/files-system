import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { folderSchema } from '@/lib/schema'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { useForm as inertiaForm } from '@inertiajs/react'
import { DialogDescription } from '@radix-ui/react-dialog'


function CreateFolder({ isOpen, onOpenChange }) {

    const form = useForm({
        resolver: zodResolver(folderSchema),
        defaultValues: {
            folder_name: "",
        },
    })

       function onSubmit(values) {
        // Do something with the form values.

        inertiaForm.post('/create-folder', values)
        console.log(values)
    }


    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className='bg-white border-0'>
                <DialogHeader>
                    <DialogTitle>Create Folder</DialogTitle>
                    <DialogDescription className='mb-4 text-sm text-gray-500'>
                        Fill the form below to create a new folder.
                    </DialogDescription>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="folder_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input placeholder="Folder Name" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit">Create Now</Button>
                        </form>
                    </Form>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default CreateFolder