import { Loader2, PlusSquare } from 'lucide-react'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { v4 as uuidv4 } from 'uuid'
import GlobalApi from './../../../service/GlobalApi'
import { useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import TemplateSelector from '../resume/components/TemplateSelector'
import { getTemplateData } from '@/data/templateDummyData'

const AddResume = ({ refreshData }) => {
  const [openDialog, setOpenDialog] = useState(false)
  const [resumeTitle, setResumeTitle] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [loading, setLoading] = useState(false)
  const { user } = useUser()
  const navigation = useNavigate()

  const onCreate = () => {
    if (!resumeTitle || !selectedTemplate) {
      return
    }
    
    setLoading(true)
    const uuid = uuidv4()
    
    // Get template dummy data
    const templateDummyData = getTemplateData(selectedTemplate.id)
    
    const data = {
      data: {
        title: resumeTitle,
        resumeId: uuid,
        userEmail: user?.primaryEmailAddress?.emailAddress,
        userName: user?.fullName,
        templateId: selectedTemplate?.id || 'modern-card',
        templateStyles: selectedTemplate?.styles || {},
        themeColor: selectedTemplate?.styles?.primaryColor || '#2563eb',
        // Include all dummy data in the initial creation
        ...templateDummyData
      }
    }
    
    GlobalApi.CreateNewResume(data).then(resp => {
      if (resp) {
        setLoading(false)
        refreshData()
        navigation('/dashboard/resume/' + uuid + "/edit")
      }
    }, (error) => {
      setLoading(false)
      console.error('Error creating resume:', error)
    })
  }

  return (
    <div>
      <div className='p-14 py-24 border items-center flex justify-center bg-secondary rounded-lg h-[280px] hover:scale-105 transition-all hover:shadow-md cursor-pointer border-dashed'
        onClick={() => setOpenDialog(true)}>
        <PlusSquare />
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Resume</DialogTitle>
            <DialogDescription>
              Add a title for your new resume and choose a template with sample data
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div>
              <Input 
                placeholder="Ex. Full Stack resume" 
                onChange={(e) => setResumeTitle(e.target.value)}
                value={resumeTitle}
              />
            </div>
            
            <TemplateSelector 
              onTemplateSelect={setSelectedTemplate}
              selectedTemplate={selectedTemplate}
            />
            
            <div className="flex justify-end gap-5">
              <Button onClick={() => setOpenDialog(false)} variant="ghost">
                Cancel
              </Button>
              <Button 
                disabled={!resumeTitle || !selectedTemplate || loading} 
                onClick={onCreate}
              >
                {loading ? <Loader2 className='animate-spin' /> : 'Create'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AddResume
