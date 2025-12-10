import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { Card, CardContent, CardTitle } from "../src/components/ui/card"
import { Button } from "../src/components/ui/button"
import { Github } from "lucide-react"
import { FaGoogle } from "react-icons/fa6";

export function CreateAccount() {
  return (
    <div className="justify-center items-center h-screen flex bg-gray-200">
      <Card className=" p-9 md:w-[500px] w-[350px] shadow-lg">
        <CardTitle className="mb-4 text-3xl text-center">Create an account</CardTitle>
        <CardContent>
          <p className="mb-4 text-center text-sm text-gray-700">
            Enter your email below to create your account
          </p>
          <div className=" md:flex gap-2.5 mb-4">
             <Button className="  bg-gray-800 mb-2.5 md:mb-0 md:w-auto w-full ">
            <Github/><p>Continue with GitHub</p> 
          </Button>

           <Button className=" bg-gray-800 md:w-auto w-full  ">
          
            <FaGoogle />  Continue with Google
             
          </Button>
          </div>
        
        </CardContent> 
        <div className="flex">
          <hr className="grow mt-3 mr-3" />
          <span className="text-sm text-gray-500">Or continue with</span>
          <hr className="grow mt-3 ml-3" />
        </div>
        
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="firstName">Email</FieldLabel>
            <Input id="firstname" type="text" placeholder="name@example.com" className="bg-gray-100"/>
            
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <FieldDescription>
              Must be at least 8 characters long.
            </FieldDescription>
            <Input id="password" type="password" placeholder="••••••••" className="bg-gray-100 "/>
          </Field>
        </FieldGroup>
      </FieldSet>
      <Button className="w-full mt-4 bg-black">Create Account</Button>
       </Card>
    </div>
   
  )
}
