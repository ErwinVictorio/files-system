import React, { useState } from 'react'
import { Separator } from "@/components/ui/separator"
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Card } from '@/components/ui/card'
import { EyeIcon, Trash2 } from 'lucide-react'
import CreateFolder from '@/components/Modals/CreateFolder'


function Home() {
    const [isOpen, setIsOpen] = useState(false)


    return (
        <main className='h-screen'>
            <header className='shadow-sm p-3'>
                <h1 className='text-2xl font-bold text-blue-700'>File System</h1>
            </header>

            {/* section for boxes */}
            <section className='p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {/* box 1 */}
                <div className='bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
                    <h2 className='text-lg font-semibold mb-2'>Total Files</h2>
                    <p className='text-3xl font-bold text-gray-800'>150</p>
                </div>
                {/* box 2 */}
                <div className='bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
                    <h2 className='text-lg font-semibold mb-2'>Total Folders</h2>
                    <p className='text-3xl font-bold text-gray-800'>10</p>
                </div>
            </section>
            <Separator className={'bg-gray-300'} />

            <div className="flex justify-between p-5">
                <div className='flex gap-3'>
                    <Button className='bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'>Upload File</Button>
                    <Button onClick={() => setIsOpen(true)} className='border-1 cursor-pointer'>Create Folder</Button>
                </div>
            </div>


            {/*  table list of folders */}
            <Card className='p-3 border-0  shadow-none'>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Folder Name</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Recebo</TableCell>
                            <TableCell className='flex gap-3'>
                                <Button className='cursor-pointer'>
                                    <Trash2 className="w-4 h-4" />
                                    Delete
                                </Button>
                                <Button className='cursor-pointer'>
                                    <EyeIcon className="w-4 h-4" />
                                    View
                                </Button>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>

            </Card>

            {/*  Modal for Adding Folder */}
            <CreateFolder
                isOpen={isOpen}
                onOpenChange={setIsOpen}
            />
        </main>
    )
}

export default Home