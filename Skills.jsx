import React, { useEffect, useState } from 'react'
import AddResume from './components/AddResume'
import { useUser } from '@clerk/clerk-react'
import GlobalApi from './../../service/GlobalApi'
import ResumeCardItem from './components/ResumeCardItem'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import dummy from '@/data/dummy'

const Dashboard = () => {
  const { user } = useUser()
  const [resumeList, setResumeList] = useState([])
  const [loading, setLoading] = useState(true)
  const [resumeInfo, setResumeInfo] = useState(dummy)

  useEffect(() => {
    user && GetResumesList()
  }, [user])

  const GetResumesList = () => {
    setLoading(true)
    GlobalApi.GetUserResumes(user?.primaryEmailAddress?.emailAddress)
      .then(resp => {
        setResumeList(resp.data.data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching resumes:', error)
        setLoading(false)
      })
  }

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div className='p-10 md:px-20 lg:px-32'>
        <h2 className='font-bold text-3xl'>My Resume</h2>
        <p>Start Creating resume for your next job role</p>
        
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-10'>
          <AddResume refreshData={GetResumesList} />
          
          {loading ? (
            <div className="col-span-full flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            resumeList.map((resume, index) => (
              <ResumeCardItem 
                resume={resume} 
                key={index} 
                refreshData={GetResumesList}
              />
            ))
          )}
        </div>
      </div>
    </ResumeInfoContext.Provider>
  )
}

export default Dashboard
