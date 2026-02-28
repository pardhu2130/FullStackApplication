import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { 
  BookOpen, 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock,
  Award,
  Plus,
  BarChart3,
  UserCheck
} from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuth()
  const { courses, getStudentRegistrations } = useData()
  
  const studentRegistrations = user?.role === 'student' 
    ? getStudentRegistrations(user.id || '')
    : []

  const registeredCourses = studentRegistrations.map(reg => 
    courses.find(course => course.id === reg.courseId)
  ).filter(Boolean)

  const totalCredits = registeredCourses.reduce((sum, course) => sum + (course?.credits || 0), 0)

  const upcomingClasses = registeredCourses
    .flatMap(course => course?.schedule || [])
    .slice(0, 3)

  const stats = {
    totalCourses: courses.length,
    activeCourses: courses.filter(c => c.status === 'active').length,
    totalStudents: 150, // Mock data
    totalEnrollments: courses.reduce((sum, course) => sum + course.enrolled, 0)
  }

  if (user?.role === 'admin') {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage courses, students, and registrations</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalCourses}</h3>
              <p className="text-gray-600 text-sm">Total Courses</p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalStudents}</h3>
              <p className="text-gray-600 text-sm">Total Students</p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <UserCheck className="w-6 h-6 text-purple-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalEnrollments}</h3>
              <p className="text-gray-600 text-sm">Total Enrollments</p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.activeCourses}</h3>
              <p className="text-gray-600 text-sm">Active Courses</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/create-course"
                  className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:shadow-md transition-all"
                >
                  <Plus className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Create New Course</p>
                    <p className="text-sm text-gray-600">Add a new course to the catalog</p>
                  </div>
                </Link>
                <Link
                  to="/courses"
                  className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:shadow-md transition-all"
                >
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Manage Courses</p>
                    <p className="text-sm text-gray-600">View and edit existing courses</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Courses</h2>
              <div className="space-y-3">
                {courses.slice(0, 3).map(course => (
                  <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-900">{course.code}</p>
                      <p className="text-sm text-gray-600">{course.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{course.enrolled}/{course.capacity}</p>
                      <p className="text-xs text-gray-600">Enrolled</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.name}!</p>
        </div>

        {/* Student Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{registeredCourses.length}</h3>
            <p className="text-gray-600 text-sm">Registered Courses</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{totalCredits}</h3>
            <p className="text-gray-600 text-sm">Total Credits</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{upcomingClasses.length}</h3>
            <p className="text-gray-600 text-sm">Classes This Week</p>
          </div>
        </div>

        {/* My Courses & Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
              <Link
                to="/courses"
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Browse All →
              </Link>
            </div>
            <div className="space-y-3">
              {registeredCourses.length > 0 ? (
                registeredCourses.map(course => (
                  <div key={course?.id} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{course?.code}</p>
                        <p className="text-sm text-gray-600">{course?.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{course?.instructor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{course?.credits} credits</p>
                        <p className="text-xs text-gray-600">{course?.schedule[0]?.day}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No courses registered yet</p>
                  <Link
                    to="/courses"
                    className="inline-flex items-center space-x-2 mt-3 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Browse Courses</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Classes</h2>
              <Link
                to="/schedule"
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                View Schedule →
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingClasses.length > 0 ? (
                upcomingClasses.map((slot, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Clock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{slot.day}</p>
                      <p className="text-sm text-gray-600">{slot.startTime} - {slot.endTime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{slot.room}</p>
                      <p className="text-xs text-gray-600">{slot.type}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No upcoming classes</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}