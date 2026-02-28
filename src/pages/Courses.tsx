import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { 
  BookOpen, 
  Users, 
  Clock, 
  MapPin, 
  Award,
  Search,
  Filter,
  Plus,
  Check,
  AlertCircle
} from 'lucide-react'

export default function Courses() {
  const { user } = useAuth()
  const { courses, registerForCourse, getStudentRegistrations, checkScheduleConflicts } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [registeringCourse, setRegisteringCourse] = useState<string | null>(null)
  const [registrationMessage, setRegistrationMessage] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  const studentRegistrations = user?.role === 'student' 
    ? getStudentRegistrations(user.id || '')
    : []

  const registeredCourseIds = studentRegistrations.map(reg => reg.courseId)

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === 'all' || course.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  const departments = ['all', ...Array.from(new Set(courses.map(course => course.department)))]

  const handleRegister = async (courseId: string) => {
    if (!user || user.role !== 'student') return

    setRegisteringCourse(courseId)
    setRegistrationMessage(null)

    // Check for conflicts
    const conflicts = checkScheduleConflicts(user.id, courseId)
    if (conflicts.length > 0) {
      setRegistrationMessage({
        type: 'error',
        message: `Schedule conflict: ${conflicts[0].message}`
      })
      setRegisteringCourse(null)
      return
    }

    const success = await registerForCourse(user.id, courseId)
    
    if (success) {
      setRegistrationMessage({
        type: 'success',
        message: 'Successfully registered for course!'
      })
    } else {
      setRegistrationMessage({
        type: 'error',
        message: 'Registration failed. Course may be full.'
      })
    }
    
    setRegisteringCourse(null)
    setTimeout(() => setRegistrationMessage(null), 3000)
  }

  const isRegistered = (courseId: string) => registeredCourseIds.includes(courseId)

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Course Catalog</h1>
              <p className="text-gray-600 mt-2">
                {user?.role === 'admin' ? 'Manage all courses' : 'Browse and register for courses'}
              </p>
            </div>
            {user?.role === 'admin' && (
              <Link
                to="/create-course"
                className="mt-4 sm:mt-0 inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Create Course</span>
              </Link>
            )}
          </div>
        </div>

        {/* Registration Message */}
        {registrationMessage && (
          <div className={`mb-6 p-4 rounded-xl flex items-center space-x-3 ${
            registrationMessage.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {registrationMessage.type === 'success' ? (
              <Check className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span>{registrationMessage.message}</span>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses by code, name, or instructor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div className="lg:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{course.code}</h3>
                  <p className="text-sm text-gray-600">{course.department}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  course.status === 'active' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {course.status}
                </span>
              </div>

              <h4 className="font-semibold text-gray-900 mb-2">{course.name}</h4>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{course.instructor}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Award className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{course.credits} credits</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{course.enrolled}/{course.capacity} enrolled</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{course.schedule[0]?.day}, {course.schedule[0]?.startTime}-{course.schedule[0]?.endTime}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{course.schedule[0]?.room}</span>
                </div>
              </div>

              {user?.role === 'student' && (
                <button
                  onClick={() => handleRegister(course.id)}
                  disabled={isRegistered(course.id) || course.enrolled >= course.capacity || registeringCourse === course.id}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
                    isRegistered(course.id)
                      ? 'bg-green-100 text-green-700 cursor-not-allowed'
                      : course.enrolled >= course.capacity
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : registeringCourse === course.id
                      ? 'bg-gray-200 text-gray-600 cursor-wait'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transform hover:scale-[1.02]'
                  }`}
                >
                  {isRegistered(course.id) ? (
                    <span className="flex items-center justify-center">
                      <Check className="w-4 h-4 mr-2" />
                      Registered
                    </span>
                  ) : course.enrolled >= course.capacity ? (
                    'Course Full'
                  ) : registeringCourse === course.id ? (
                    'Registering...'
                  ) : (
                    'Register'
                  )}
                </button>
              )}

              {user?.role === 'admin' && (
                <div className="flex space-x-2">
                  <button className="flex-1 py-2 px-4 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition-all">
                    Edit
                  </button>
                  <button className="flex-1 py-2 px-4 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-all">
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}