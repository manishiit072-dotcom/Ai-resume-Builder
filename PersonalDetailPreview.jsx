import React, { useEffect, useState } from 'react'
import FormSection from '../../components/FormSection'
import ResumePreview from '../../components/ResumePreview'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import dummy from '@/data/dummy'
import { useParams } from 'react-router-dom'
import GlobalApi from '../../../../../service/GlobalApi'
import ATSScore from '../../components/ATSScore'

const EditResume = () => {
  const params = useParams()
  const [resumeInfo, setResumeInfo] = useState(dummy)
  const [showATSScore, setShowATSScore] = useState(false)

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
        }
      })
      .catch(error => {
        console.log(error)
      })
  }

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div className='grid grid-cols-1 md:grid-cols-2 p-10 gap-10'>
        {/* Form Section */}
        <div>
          <FormSection />
        </div>
        
        {/* Preview/ATS Score Section */}
        <div>
          <div className="flex gap-2 mb-5">
            <button
              onClick={() => setShowATSScore(false)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                !showATSScore 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setShowATSScore(true)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showATSScore 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ATS Score
            </button>
          </div>
          
          {showATSScore ? <ATSScore /> : <ResumePreview />}
        </div>
      </div>
    </ResumeInfoContext.Provider>
  )
}

export default EditResume
