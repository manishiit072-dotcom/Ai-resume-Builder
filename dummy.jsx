import React, { useContext, useEffect, useState } from 'react'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { calculateATSScore } from '../../../../service/ATSScroring'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, AlertCircle, TrendingUp, Award } from 'lucide-react'

const ATSScore = () => {
  const { resumeInfo } = useContext(ResumeInfoContext)
  const [atsResult, setAtsResult] = useState(null)

  useEffect(() => {
    if (resumeInfo) {
      const result = calculateATSScore(resumeInfo)
      setAtsResult(result)
    }
  }, [resumeInfo])

  if (!atsResult) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-sm text-gray-500">Calculating ATS Score...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBackground = (score) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Award className="h-5 w-5" />
            ATS Resume Score
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${getScoreBackground(atsResult.score)} mb-4`}>
            <span className={`text-3xl font-bold ${getScoreColor(atsResult.score)}`}>
              {atsResult.score}
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Badge variant="outline" className={`${getScoreColor(atsResult.score)} border-current`}>
              Grade: {atsResult.grade}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">
            {atsResult.score >= 80 ? 'Excellent! Your resume is highly ATS-friendly.' :
             atsResult.score >= 60 ? 'Good score, but there\'s room for improvement.' :
             'Your resume needs significant improvements for ATS compatibility.'}
          </p>
        </CardContent>
      </Card>

      {/* Score Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Score Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(atsResult.breakdown).map(([category, score]) => (
            <div key={category} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium capitalize">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="text-sm font-semibold">{score}%</span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Strengths */}
      {atsResult.strengths.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {atsResult.strengths.map((strength, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                  {strength}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Improvements */}
      {atsResult.improvements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-600">
              <AlertCircle className="h-5 w-5" />
              Areas for Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {atsResult.improvements.map((improvement, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-orange-500 flex-shrink-0" />
                  {improvement}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default ATSScore
