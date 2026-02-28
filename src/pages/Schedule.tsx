import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import Navigation from '../components/Navigation'
import { 
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Users,
  ChevronLeft,
  ChevronRight,
  Download,
  Grid3x3,
  List
} from 'lucide-react'

export default function Schedule() {
  const { user } = useAuth()
  const { courses, getStudentRegistrations } = useData()
  const [currentWeek, setCurrentWeek] = useState(0)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const studentRegistrations = user?.role === 'student' 
    ? getStudentRegistrations(user.id || '')
    : []

  const registeredCourses = studentRegistrations.map(reg => 
    courses.find(course => course.id === reg.courseId)
  ).filter(Boolean)

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ]

  const getScheduleForDay = (day: string) => {
    return registeredCourses.flatMap(course => 
      course?.schedule.filter(slot => slot.day === day) || []
    )
  }

  const getTimePosition = (time: string) => {
    const hour = parseInt(time.split(':')[0])
    const minute = parseInt(time.split(':')[1])
    return (hour - 8) * 60 + minute
  }

  const getSlotHeight = (startTime: string, endTime: string) => {
    const start = getTimePosition(startTime)
    const end = getTimePosition(endTime)
    return (end - start) / 60
  }

  const changeWeek = (direction: 'prev' | 'next') => {
    setCurrentWeek(prev => prev + (direction === 'next' ? 1 : -1))
  }

  const exportSchedule = () => {
    const scheduleData = registeredCourses.map(course => ({
      code: course?.code,
      name: course?.name,
      instructor: course?.instructor,
      schedule: course?.schedule
    }))
    
    const dataStr = JSON.stringify(scheduleData, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `schedule-${user?.name.replace(/\s+/g, '-').toLowerCase()}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  if (user?.role !== 'student') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Schedule View</h2>
          <p className="text-gray-600">Schedule view is available for students only</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Schedule</h1>
              <p className="text-gray-600 mt-2">View your weekly course schedule</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
              >
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid3x3 className="w-4 h-4" />}
                <span>{viewMode === 'grid' ? 'List View' : 'Grid View'}</span>
              </button>
              <button
                onClick={exportSchedule}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        {registeredCourses.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-12 border border-white/20 shadow-lg text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No courses registered</h3>
            <p className="text-gray-600 mb-6">Register for courses to see your schedule here</p>
            <a
              href="/courses"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse Courses</span>
            </a>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => changeWeek('prev')}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-medium text-gray-900">
                      Week {currentWeek + 1} - {new Date(Date.now() + currentWeek * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => changeWeek('next')}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <div className="min-w-[800px]">
                    <div className="grid grid-cols-8 border-b border-gray-200">
                      <div className="p-3 text-center font-medium text-gray-700 border-r border-gray-200">Time</div>
                      {weekDays.map(day => (
                        <div key={day} className="p-3 text-center font-medium text-gray-700">
                          {day.slice(0, 3)}
                        </div>
                      ))}
                    </div>

                    <div className="relative">
                      {timeSlots.map(time => (
                        <div key={time} className="grid grid-cols-8 border-b border-gray-100">
                          <div className="p-3 text-center text-sm text-gray-600 border-r border-gray-200">
                            {time}
                          </div>
                          {weekDays.map(day => {
                            const slots = getScheduleForDay(day)
                            const currentSlot = slots.find(slot => {
                              const slotStart = getTimePosition(slot.startTime)
                              const slotEnd = getTimePosition(slot.endTime)
                              const currentTime = getTimePosition(time)
                              return currentTime >= slotStart && currentTime < slotEnd
                            })

                            if (currentSlot) {
                              const course = registeredCourses.find(c => 
                                c?.schedule.some(s => s.id === currentSlot.id)
                              )
                              const height = getSlotHeight(currentSlot.startTime, currentSlot.endTime)
                              
                              return (
                                <div
                                  key={`${day}-${time}`}
                                  className="relative p-1 border-r border-gray-100"
                                  style={{ minHeight: `${height * 60}px` }}
                                >
                                  <div className="absolute inset-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-2 shadow-lg">
                                    <p className="font-semibold text-xs">{course?.code}</p>
                                    <p className="text-xs opacity-90">{course?.name}</p>
                                    <p className="text-xs opacity-75 mt-1">
                                      {currentSlot.startTime} - {currentSlot.endTime}
                                    </p>
                                    <p className="text-xs opacity-75">
                                      <MapPin className="w-3 h-3 inline mr-1" />
                                      {currentSlot.room}
                                    </p>
                                  </div>
                                </div>
                              )
                            }

                            return <div key={`${day}-${time}`} className="p-3 border-r border-gray-100"></div>
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {weekDays.map(day => {
                  const daySlots = getScheduleForDay(day)
                  if (daySlots.length === 0) return null

                  return (
                    <div key={day} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">{day}</h3>
                      <div className="space-y-3">
                        {daySlots.map(slot => {
                          const course = registeredCourses.find(c => 
                            c?.schedule.some(s => s.id === slot.id)
                          )
                          return (
                            <div key={slot.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                                    <BookOpen className="w-5 h-5 text-white" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-gray-900">{course?.code}</p>
                                    <p className="text-sm text-gray-600">{course?.name}</p>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">
                                  <Clock className="w-4 h-4 inline mr-1" />
                                  {slot.startTime} - {slot.endTime}
                                </p>
                                <p className="text-sm text-gray-600">
                                  <MapPin className="w-4 h-4 inline mr-1" />
                                  {slot.room}
                                </p>
                                <p className="text-xs text-gray-500 capitalize">{slot.type}</p>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Course Summary */}
            <div className="mt-8 bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Registered Courses Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {registeredCourses.map(course => (
                  <div key={course?.id} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{course?.code}</h4>
                      <span className="text-sm text-gray-600">{course?.credits} credits</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{course?.name}</p>
                    <p className="text-xs text-gray-500">
                      <Users className="w-3 h-3 inline mr-1" />
                      {course?.instructor}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Total Credits:</span>
                  <span className="text-lg font-bold text-blue-600">
                    {registeredCourses.reduce((sum, course) => sum + (course?.credits || 0), 0)}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}