import React, { useContext, useState } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from '@/components/ui/button'
import { LayoutGrid } from 'lucide-react'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { useParams } from 'react-router-dom'
import GlobalApi from '../../../../service/GlobalApi'
import { toast } from 'sonner'

const ThemeColor = () => {
  const colors = [
    "#FF5733", "#33FF57", "#3357FF", "#FF33F1", "#F1FF33",
    "#33FFF1", "#F133FF", "#FF8C33", "#8C33FF", "#33FF8C",
    "#FF3333", "#33FF33", "#3333FF", "#FFFF33", "#FF33FF",
    "#33FFFF", "#C70039", "#900C3F", "#581845", "#FFC300"
  ]

  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext)
  const [selectedColor, setSelectedColor] = useState()
  const params = useParams()

  const onColorSelect = (color) => {
    setSelectedColor(color)
    setResumeInfo({
      ...resumeInfo,
      themeColor: color
    })
    const data = {
      data: {
        themeColor: color
      }
    }
    GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(resp => {
      toast('Theme Color Updated')
    })
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm"
          className="flex gap-2"> <LayoutGrid /> Theme</Button>
      </PopoverTrigger>
      <PopoverContent>
        <h2 className='mb-2 text-sm font-bold'>Select Theme Color</h2>
        <div className='grid grid-cols-5 gap-3'>
          {colors.map((item, index) => (
            <div
              key={index}
              onClick={() => onColorSelect(item)}
              className={`h-5 w-5 rounded-full cursor-pointer
             hover:border-black border
             ${selectedColor == item && 'border border-black'}
             `}
              style={{
                backgroundColor: item
              }}>

            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default ThemeColor
