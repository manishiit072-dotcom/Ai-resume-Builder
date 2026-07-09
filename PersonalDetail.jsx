import { Download, Eye, MoreVertical, Notebook, Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import GlobalApi from '../../../service/GlobalApi'
import { toast } from 'sonner'

const ResumeCardItem = ({ resume, refreshData }) => {
  const [openDialog, setOpenDialog] = useState(false)
  const [loading, setLoading] = useState(false)

  const onDelete = () => {
    setLoading(true)
    GlobalApi.DeleteResumeById(resume.documentId).then(resp => {
      toast('Resume Deleted!')
      refreshData()
      setLoading(false)
      setOpenDialog(false)
    }, (error) => {
      setLoading(false)
      console.error('Delete error:', error)
      toast('Error while deleting!')
    })
  }

  const onDownload = () => {
    window.print()
  }

  return (
    <div className='group hover:scale-105 transition-all duration-300 cursor-pointer'>
      <Link to={'/dashboard/resume/' + resume.documentId + "/edit"}>
        <div className='p-14 bg-gradient-to-b from-pink-100 via-purple-50 to-blue-100 
                        h-[280px] rounded-t-lg border-t-4 shadow-md hover:shadow-lg'
          style={{
            borderColor: resume?.attributes?.themeColor || '#9f5bff'
          }}>
          <div className='flex items-center justify-center h-[180px]'>
            <Notebook className='h-16 w-16 text-gray-400' />
          </div>
        </div>
      </Link>
      
      <div className='border p-3 flex justify-between items-center text-white rounded-b-lg shadow-lg'
        style={{
          background: resume?.attributes?.themeColor || '#9f5bff'
        }}>
        <div className='flex-1 min-w-0 mr-2'>
          <h2 className='text-sm font-medium truncate'>
            {resume?.attributes?.title || 'Untitled Resume'}
          </h2>
        </div>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white hover:bg-white/20 flex-shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-40 p-2" align="end">
            <div className="flex flex-col space-y-1">
              <Link to={'/dashboard/resume/' + resume.documentId + "/edit"}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Eye className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              </Link>
              
              <Link to={'/my-resume/' + resume.documentId + "/view"}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Eye className="mr-2 h-4 w-4" />
                  View
                </Button>
              </Link>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start"
                onClick={onDownload}
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50"
                onClick={() => setOpenDialog(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete your resume.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setOpenDialog(false)}>
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={onDelete}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export default ResumeCardItem
