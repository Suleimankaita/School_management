import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Layout from './Layout/Layout'
import Gallery from './components/pages/Gallery'
import Portal from './components/pages/Portal'
import Admissions from './components/pages/AdmissionPage'
import Events from './components/pages/Events'
import FAQ from './components/pages/Faqs'
import Nursery from './components/pages/Nursery'
import Primary from './components/pages/Primary'
import Secondary from './components/pages/Scholl'
import ICTTraining from './components/pages/ICtTraining'
import Sports from './components/pages/Supports'
import ContactPage from './components/pages/Contact'
import ProgramsPage from './components/pages/Programs'
import AboutPage from './components/pages/About'
import Login from './pages/Auth/Login'
import SchoolProfileSystem from './components/pages/prs'
import S from './S'
import ForgotPassword from './pages/Auth/ForgotPassword'
import ResetPassword from './pages/Auth/ResetPassword'
import PrivateLayout from './Layout/PrivateLayout'
import StudentRegistration from './pages/private/students/StudentRegistration'
import Students from './pages/private/students/Students'
import StudentProfile from './pages/private/students/StudentProfile'
import StudentProfile_edit from './pages/private/students/Student_Edit_profile' 
import Attendance from './pages/private/students/Student_Atendance'
import ATS from './pages/private/students/ATS'
import Results from './pages/private/Result/Result'
import Teachers from './pages/private/Teacher/Teacher'
import TeacherId from './pages/private/Teacher/TeacherId'
import Reports from './pages/private/students/Reports'
import AdministrationPage from './pages/private/AdministrationPage'
import RoleDashboard from './pages/private/RoleDashboard'
import RolePermissions from './pages/private/RolePermissions'
import RoleGuard from './components/RoleGuard'
const App = () => {
  return (
      <Routes>
        <Route path='/s' element={<S/>}></Route>
        <Route path='/Login' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route path='/ForgotPassword' element={<ForgotPassword />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/ResetPassword' element={<ResetPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        

          <Route element={<PrivateLayout />}>

        <Route
          path="/dashboard"
          element={<RoleDashboard />}
        />
        <Route path="/admin" element={<RoleGuard allowedRole="Administrator"><RoleDashboard role="Administrator" /></RoleGuard>} />
        <Route path="/principal" element={<RoleGuard allowedRole="Principal"><RoleDashboard role="Principal" /></RoleGuard>} />
        <Route path="/teacher" element={<RoleGuard allowedRole="Teacher"><RoleDashboard role="Teacher" /></RoleGuard>} />
        <Route path="/student" element={<RoleGuard allowedRole="Student"><RoleDashboard role="Student" /></RoleGuard>} />
        <Route path="/parent" element={<RoleGuard allowedRole="Parent"><RoleDashboard role="Parent" /></RoleGuard>} />
        <Route path="/roles" element={<RoleGuard permission="settings"><RolePermissions /></RoleGuard>} />
        <Route path="/profile" element={<RoleGuard><AdministrationPage moduleId="profile" /></RoleGuard>} />
        <Route path="/settings" element={<RoleGuard permission="settings"><AdministrationPage moduleId="settings" /></RoleGuard>} />
        <Route path="/classes" element={<RoleGuard permission="classes"><AdministrationPage moduleId="classes" /></RoleGuard>} />
        <Route path="/subjects" element={<RoleGuard permission="subjects"><AdministrationPage moduleId="subjects" /></RoleGuard>} />
        <Route path="/attendance" element={<RoleGuard permission="attendance"><Attendance /></RoleGuard>} />
        <Route path="/assignments" element={<RoleGuard permission="assignments"><AdministrationPage moduleId="assignments" /></RoleGuard>} />
        <Route path="/exams" element={<RoleGuard permission="exams"><AdministrationPage moduleId="exams" /></RoleGuard>} />
        <Route path="/results" element={<RoleGuard permission="results"><Results /></RoleGuard>} />
        <Route path="/timetable" element={<RoleGuard permission="timetable"><AdministrationPage moduleId="timetable" /></RoleGuard>} />
        <Route path="/fees" element={<RoleGuard permission="fees"><AdministrationPage moduleId="fees" /></RoleGuard>} />
        <Route path="/expenses" element={<RoleGuard permission="expenses"><AdministrationPage moduleId="expenses" /></RoleGuard>} />
        <Route path="/reports" element={<RoleGuard permission="reports"><Reports /></RoleGuard>} />
        <Route path="/announcements" element={<RoleGuard permission="announcements"><AdministrationPage moduleId="announcements" /></RoleGuard>} />
        <Route path="/messages" element={<RoleGuard permission="messages"><AdministrationPage moduleId="messages" /></RoleGuard>} />
        <Route
          path="/StudentRegistration"
          element={<RoleGuard permission="studentCreate"><StudentRegistration/></RoleGuard>}
        />
        
        <Route
          path="/Teachers"
        >
          <Route index element={<RoleGuard permission="teachers"><Teachers/></RoleGuard>}/>
          <Route path=':id' element={<RoleGuard permission="teachers"><TeacherId/></RoleGuard>}/>

        </Route>
        <Route
          path="/Students"
        >
          <Route
            index
            element={<RoleGuard permission="students"><Students/></RoleGuard>}
          />
          <Route
            path=":id"
            element={<RoleGuard permission="students"><StudentProfile/></RoleGuard>}
          />
          <Route
            path="reports"
            element={<RoleGuard permission="reports"><Reports/></RoleGuard>}
          />
          <Route
            path="Attendance"
            element={<RoleGuard permission="attendance"><Attendance/></RoleGuard>}
          />
          <Route
            path=":id/edit"
            element={<RoleGuard permission="studentEdit"><StudentProfile_edit/></RoleGuard>}
          />
          <Route
            path=":id/attendance"
            element={<RoleGuard permission="attendance"><ATS/></RoleGuard>}
          />
          
          <Route
            path="results"
            element={<RoleGuard permission="results"><Results/></RoleGuard>}
          />
          
        </Route>
       
        </Route>


        <Route path="/" element={<Layout/>} >
        <Route index element={<Home />} />
        <Route path='/Gallery' element={<Gallery />} />
        <Route path='/Contact' element={<ContactPage />} />
        <Route path='/Programs' element={<ProgramsPage />} />
        <Route path='/About' element={<AboutPage />} />
        <Route path='/Admissions' element={<Admissions />} />
        <Route path='/Portal' element={<Portal />} />
        <Route path='/Events' element={<Events />} />
        <Route path='/FAQ' element={<FAQ />} />
        <Route path='/Nursery' element={<Nursery />} />
        <Route path='/Primary' element={<Primary />} />
        <Route path='/Secondary' element={<Secondary />} />
        <Route path='/ICTTraining' element={<ICTTraining />} />
        <Route path='/Sports' element={<Sports/>} />
        <Route path='/SchoolProfile/:position' element={<SchoolProfileSystem/>} />
        </Route>
      </Routes>
  )
}

export default App
