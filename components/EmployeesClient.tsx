"use client"
import { useState } from 'react'
import EmployeeForm from './EmployeeForm'
import EmployeeList from './EmployeeList'

export default function EmployeesClient(){
  const [version, setVersion] = useState(0)
  return (
    <div className="space-y-4">
      <EmployeeForm onCreated={()=> setVersion(v=> v+1)} />
      <EmployeeList key={version} />
    </div>
  )
}
