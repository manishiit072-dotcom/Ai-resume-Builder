import React, { useState, useEffect, useContext } from 'react'
import { useUser } from '@clerk/clerk-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, Crown, Check, Plus, Image as ImageIcon } from 'lucide-react'
import TemplateService from './../../../../service/TemplateService'
import { toast } from 'sonner'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { getTemplateData } from '@/data/templateDummyData'

const TemplateSelector = ({ onTemplateSelect, selectedTemplate }) => {
  const { user } = useUser()
  const { setResumeInfo } = useContext(ResumeInfoContext)
  const [defaultTemplates, setDefaultTemplates] = useState([])
  const [userTemplates, setUserTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploadDialog, setUploadDialog] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)

  // Custom template upload form
  const [customTemplate, setCustomTemplate] = useState({
    name: '',
    category: 'Custom',
    previewFile: null,
    styles: {
      primaryColor: '#2563eb',
      secondaryColor: '#1e40af',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'modern',
      layout: 'single-column'
    }
  })

  useEffect(() => {
    loadTemplates()
  }, [user])

  const loadTemplates = async () => {
    try {
      const [defaultRes, userRes] = await Promise.all([
        TemplateService.GetDefaultTemplates(),
        user ? TemplateService.GetUserTemplates(user.primaryEmailAddress?.emailAddress) : Promise.resolve({ data: [] })
      ])
      
      setDefaultTemplates(defaultRes.data)
      setUserTemplates(userRes.data)
      setLoading(false)
    } catch (error) {
      console.error('Error loading templates:', error)
      setLoading(false)
    }
  }

  const handleTemplateSelect = (template) => {
    // Get dummy data for the selected template
    const templateDummyData = getTemplateData(template.id)
    
    // Update the resume info context with dummy data and template info
    setResumeInfo({
      ...templateDummyData,
      templateId: template.id,
      templateStyles: template.styles,
      themeColor: template.styles?.primaryColor || templateDummyData.themeColor
    })
    
    // Call the parent callback
    onTemplateSelect(template)
    
    toast.success(`Template "${template.name}" selected with sample data!`)
  }

  const handleCustomTemplateUpload = async (e) => {
    e.preventDefault()
    if (!customTemplate.name || !customTemplate.previewFile) {
      toast.error('Please fill in all required fields')
      return
    }

    setUploadLoading(true)
    try {
      const templateData = {
        name: customTemplate.name,
        category: customTemplate.category,
        styles: customTemplate.styles,
        isPremium: false
      }

      const uploadRes = await TemplateService.UploadCustomTemplate(
        templateData,
        user.primaryEmailAddress?.emailAddress
      )

      const previewURL = await TemplateService.UploadTemplateImage(
        customTemplate.previewFile[0],
        uploadRes.data.id
      )

      const finalTemplate = {
        ...templateData,
        id: uploadRes.data.id,
        preview: previewURL,
        isCustom: true
      }

      setUserTemplates([...userTemplates, finalTemplate])
      setUploadDialog(false)
      setCustomTemplate({
        name: '',
        category: 'Custom',
        previewFile: null,
        styles: {
          primaryColor: '#2563eb',
          secondaryColor: '#1e40af',
          fontFamily: 'Inter, sans-serif',
          headerStyle: 'modern',
          layout: 'single-column'
        }
      })
      
      toast.success('Custom template uploaded successfully!')
    } catch (error) {
      console.error('Error uploading template:', error)
      toast.error('Failed to upload template')
    }
    setUploadLoading(false)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  const TemplateCard = ({ template, isSelected }) => (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isSelected ? 'ring-2 ring-primary shadow-lg' : ''
      }`}
      onClick={() => handleTemplateSelect(template)}
    >
      <CardContent className="p-0">
        <div className="relative">
          <TemplatePreview template={template} />
          {template.isPremium && (
            <Badge className="absolute top-2 right-2 bg-yellow-500">
              <Crown className="h-3 w-3 mr-1" />
              Premium
            </Badge>
          )}
          {isSelected && (
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center rounded-t-lg">
              <div className="bg-primary text-white rounded-full p-2">
                <Check className="h-6 w-6" />
              </div>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg">{template.name}</h3>
          <Badge variant="outline" className="mt-1">
            {template.category}
          </Badge>
          {template.isCustom && (
            <Badge variant="secondary" className="mt-1 ml-2">
              Custom
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )

  const TemplatePreview = ({ template }) => {
    const getPreviewLayout = () => {
      switch (template.layout) {
        case 'card-based':
          return (
            <div className="w-full h-48 bg-gray-50 p-2 rounded-t-lg">
              <div className="bg-white rounded-lg p-2 mb-2 shadow-sm">
                <div className="h-4 bg-blue-500 rounded mb-2"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-300 rounded"></div>
                  <div className="h-1 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="bg-white rounded-lg p-2 shadow-sm">
                  <div className="h-2 bg-blue-400 rounded mb-1"></div>
                  <div className="h-1 bg-gray-200 rounded"></div>
                </div>
                <div className="bg-white rounded-lg p-2 shadow-sm">
                  <div className="h-2 bg-blue-400 rounded mb-1"></div>
                  <div className="h-1 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          )
        case 'timeline':
          return (
            <div className="w-full h-48 bg-white rounded-t-lg overflow-hidden">
              <div className="h-12 bg-gradient-to-r from-purple-500 to-blue-500"></div>
              <div className="p-2">
                <div className="relative pl-3">
                  <div className="absolute left-1 top-0 bottom-0 w-0.5 bg-purple-300"></div>
                  <div className="space-y-2">
                    <div className="relative">
                      <div className="absolute -left-2 w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="h-1 bg-gray-300 rounded ml-2"></div>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-2 w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="h-1 bg-gray-300 rounded ml-2"></div>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-2 w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="h-1 bg-gray-300 rounded ml-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        case 'sidebar-left':
          return (
            <div className="w-full h-48 bg-white rounded-t-lg flex overflow-hidden">
              <div className="w-1/3 bg-gray-800 p-2">
                <div className="w-6 h-6 bg-green-500 rounded-full mx-auto mb-2"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-white/70 rounded"></div>
                  <div className="h-1 bg-white/50 rounded"></div>
                  <div className="h-1 bg-white/30 rounded"></div>
                </div>
              </div>
              <div className="flex-1 p-2">
                <div className="space-y-1">
                  <div className="h-1 bg-gray-300 rounded"></div>
                  <div className="h-1 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-1 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          )
        default:
          return (
            <div className="w-full h-48 bg-white rounded-t-lg p-2">
              <div className="h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded mb-2"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
          )
      }
    }

    return getPreviewLayout()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Choose a Template</h2>
          <p className="text-gray-600">Select a professional template to get started with sample data</p>
        </div>
        
        <Dialog open={uploadDialog} onOpenChange={setUploadDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Upload Custom Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Upload Custom Template</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCustomTemplateUpload} className="space-y-4">
              <div>
                <Label htmlFor="templateName">Template Name</Label>
                <Input
                  id="templateName"
                  value={customTemplate.name}
                  onChange={(e) => setCustomTemplate({
                    ...customTemplate,
                    name: e.target.value
                  })}
                  placeholder="Enter template name"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="templatePreview">Preview Image</Label>
                <Input
                  id="templatePreview"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCustomTemplate({
                    ...customTemplate,
                    previewFile: e.target.files
                  })}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <Input
                    id="primaryColor"
                    type="color"
                    value={customTemplate.styles.primaryColor}
                    onChange={(e) => setCustomTemplate({
                      ...customTemplate,
                      styles: {
                        ...customTemplate.styles,
                        primaryColor: e.target.value
                      }
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <Input
                    id="secondaryColor"
                    type="color"
                    value={customTemplate.styles.secondaryColor}
                    onChange={(e) => setCustomTemplate({
                      ...customTemplate,
                      styles: {
                        ...customTemplate.styles,
                        secondaryColor: e.target.value
                      }
                    })}
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setUploadDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={uploadLoading}>
                  {uploadLoading ? 'Uploading...' : 'Upload Template'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="default" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="default">Default Templates</TabsTrigger>
          <TabsTrigger value="custom">My Templates ({userTemplates.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="default" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {defaultTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                isSelected={selectedTemplate?.id === template.id}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="custom" className="space-y-4">
          {userTemplates.length === 0 ? (
            <div className="text-center py-12">
              <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No custom templates</h3>
              <p className="text-gray-500 mb-4">Upload your own template designs to get started</p>
              <Button onClick={() => setUploadDialog(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Your First Template
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  isSelected={selectedTemplate?.id === template.id}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default TemplateSelector
