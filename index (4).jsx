import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import React, { useContext } from 'react'
import {
  ModernCardLayout,
  TimelineLayout,
  SidebarLayout
} from './templates/TemplateLayout'

const ResumePreview = ({ isPrintMode = false }) => {
  const { resumeInfo } = useContext(ResumeInfoContext)
  
  const renderTemplate = () => {
    const templateId = resumeInfo?.templateId || 'modern-card'
    
    switch (templateId) {
      case 'modern-card':
        return <ModernCardLayout isPrintMode={isPrintMode} />
      case 'timeline':
        return <TimelineLayout isPrintMode={isPrintMode} />
      case 'sidebar':
        return <SidebarLayout isPrintMode={isPrintMode} />
      default:
        return <ModernCardLayout isPrintMode={isPrintMode} />
    }
  }

  return (
    <div className={`shadow-lg h-full ${!isPrintMode ? 'border-t-[20px]' : ''}`} 
         style={{ borderColor: !isPrintMode ? resumeInfo?.themeColor : 'transparent' }}>
      <div id="print-area">
        {renderTemplate()}
      </div>
    </div>
  )
}

export default ResumePreview
