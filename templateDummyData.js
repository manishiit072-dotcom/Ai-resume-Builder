import React, { useState } from 'react'
import PersonalDetail from './forms/PersonalDetail'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, Home, LayoutGrid } from 'lucide-react'
import Summery from './forms/Summery'
import Experience from './forms/Experience'
import Education from './forms/Education'
import Skills from './forms/Skills'
import { Link, useParams } from 'react-router-dom'
import ThemeColor from './ThemeColor'
import PDFExport from '../../components/PDFExport' // Fixed import path

const FormSection = () => {
  const [activeFormIndex, setActiveFormIndex] = useState(1)
  const [enabledNext, setEnabledNext] = useState(false)
  const { resumeId } = useParams()

  const formList = [
    { id: 1, title: 'Personal Detail', icon: <Home /> },
    { id: 2, title: 'Summary', icon: <LayoutGrid /> },
    { id: 3, title: 'Professional Experience', icon: <LayoutGrid /> },
    { id: 4, title: 'Educational', icon: <LayoutGrid /> },
    { id: 5, title: 'Skills', icon: <LayoutGrid /> }
  ]

  return (
    <div>
      <div className='flex justify-between items-center'>
        <div className='flex gap-5'>
          <Link to={"/dashboard"}>
            <Button><ArrowLeft /></Button>
          </Link>
          <ThemeColor />
        </div>
        <div className='flex gap-2'>
          <PDFExport resumeId={resumeId} fileName={`resume-${resumeId}`} />
          {activeFormIndex > 1 && (
            <Button size="sm" onClick={() => setActiveFormIndex(activeFormIndex - 1)}>
              <ArrowLeft />
            </Button>
          )}
          {activeFormIndex < formList.length && (
            <Button 
              disabled={!enabledNext} 
              className="flex gap-2" 
              size="sm"
              onClick={() => setActiveFormIndex(activeFormIndex + 1)}
            >
              Next <ArrowRight />
            </Button>
          )}
        </div>
      </div>

      {/* Form List */}
      <div className='grid grid-cols-2 md:grid-cols-5 gap-5 mt-5'>
        {formList.map((item, index) => (
          <div 
            key={index}
            className={`flex items-center gap-2 p-5 border rounded-lg cursor-pointer hover:border-primary hover:shadow-md transition-all
              ${activeFormIndex == item.id && 'border-primary shadow-md bg-primary/10'}
            `}
            onClick={() => setActiveFormIndex(item.id)}
          >
            {item.icon}
            <h2 className='text-xs'>{item.title}</h2>
          </div>
        ))}
      </div>

      {/* Form Components */}
      <div className='mt-10'>
        {activeFormIndex == 1 ? 
          <PersonalDetail enabledNext={(v) => setEnabledNext(v)} /> :
        activeFormIndex == 2 ? 
          <Summery enabledNext={(v) => setEnabledNext(v)} /> :
        activeFormIndex == 3 ? 
          <Experience enabledNext={(v) => setEnabledNext(v)} /> :
        activeFormIndex == 4 ? 
          <Education enabledNext={(v) => setEnabledNext(v)} /> :
        activeFormIndex == 5 ? 
          <Skills enabledNext={(v) => setEnabledNext(v)} /> :
        null}
      </div>
    </div>
  )
}

export default FormSection
