import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import ResumePreview from '@/dashboard/resume/components/ResumePreview'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import GlobalApi from '../../../../../service/GlobalApi'
import dummy from '@/data/dummy'

const ViewResume = () => {
  const params = useParams()
  const [resumeInfo, setResumeInfo] = useState(dummy)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params?.resumeId) {
      GetResumeInfo()
    }
  }, [params])

  const GetResumeInfo = () => {
    GlobalApi.GetResumeById(params?.resumeId)
      .then(resp => {
        if (resp.data.data) {
          setResumeInfo(resp.data.data.attributes)
        } else {
          setResumeInfo(dummy)
        }
        setLoading(false)
      })
      .catch(error => {
        console.log(error)
        setResumeInfo(dummy)
        setLoading(false)
      })
  }

  const handleDownload = () => {
    window.print()
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div id="no-print" className="my-10 mx-10 md:mx-20 lg:mx-36">
        <h2 className="text-center text-2xl font-medium">
          Congrats! Your Ultimate AI generated Resume is ready!
        </h2>
        <p className="text-center text-gray-400">
          Now you are ready to download your resume and you can share unique resume URL with your friends and family
        </p>
        <div className="flex justify-between px-44 my-10">
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
      <div className="mx-10 md:mx-20 lg:mx-36">
        <div id="print-area">
          <ResumePreview />
        </div>
      </div>
    </ResumeInfoContext.Provider>
  )
}

export default ViewResume
